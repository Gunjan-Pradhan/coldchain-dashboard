#include <WiFi.h>
#include <PubSubClient.h>
#include <Wire.h>
#include <Adafruit_BMP085.h>
#include <TinyGPS++.h>
#include <DHT.h>

// ================= WIFI =================
const char* ssid = "Nothing";
const char* password = "bob@2112";

// ================= MQTT =================
const char* mqtt_server = "broker.hivemq.com";

// ================= PINS =================

// Ultrasonic
#define TRIG_PIN 5
#define ECHO_PIN 19

// Switches
#define ENGINE_SWITCH_PIN 4
#define SOS_BUTTON_PIN 35

// Buzzers
#define BUZZER1_PIN 25
#define BUZZER2_PIN 26

// I2C
#define SDA_PIN 22
#define SCL_PIN 23

// GPS
#define GPS_RX 13
#define GPS_TX 12

// DHT11
#define DHTPIN 27
#define DHTTYPE DHT11

// ================= OBJECTS =================
WiFiClient espClient;
PubSubClient client(espClient);

HardwareSerial gpsSerial(2);
TinyGPSPlus gps;

Adafruit_BMP085 bmp;

DHT dht(DHTPIN, DHTTYPE);

// ================= FUEL CALIBRATION =================
float tankFullDistance = 3.0;
float tankEmptyDistance = 9.5;

// ================= GPS DEFAULT =================
float defaultLat = 13.012381;
float defaultLng = 77.704024;

// ================= SOS =================
bool emergencyMode = false;
bool buttonPressed = false;

unsigned long pressStartTime = 0;

const unsigned long holdTime = 5000;

// ================= BUZZER VARIABLES =================
bool warningBuzzerActive = false;

unsigned long warningBuzzerStart = 0;

// ================= TIMING =================
unsigned long lastPublish = 0;

// ================= MQTT RECONNECT =================
void reconnect()
{
  static unsigned long lastAttempt = 0;

  if(millis() - lastAttempt > 5000)
  {
    lastAttempt = millis();

    Serial.println("Connecting MQTT...");

    if(client.connect("ColdChainTracker"))
    {
      Serial.println("MQTT Connected");

      client.publish(
        "coldchain/status",
        "ONLINE"
      );
    }
    else
    {
      Serial.print("MQTT Failed rc = ");

      Serial.println(client.state());
    }
  }
}

// ================= WARNING BUZZER =================
void runWarningBuzzer()
{
  if(warningBuzzerActive)
  {
    if(millis() - warningBuzzerStart <= 2000)
    {
      digitalWrite(BUZZER1_PIN, HIGH);
    }
    else
    {
      digitalWrite(BUZZER1_PIN, LOW);

      warningBuzzerActive = false;
    }
  }
}

// ================= EMERGENCY SIREN =================
void runEmergencySiren()
{
  if(emergencyMode)
  {
    int freq =
      (millis() / 5) % 400 + 600;

    tone(BUZZER2_PIN, freq);
  }
  else
  {
    noTone(BUZZER2_PIN);
  }
}

// ================= SOS =================
void checkSOS()
{
  int state = digitalRead(SOS_BUTTON_PIN);

  if(state == HIGH)
  {
    if(!buttonPressed)
    {
      buttonPressed = true;

      pressStartTime = millis();
    }
    else if(millis() - pressStartTime >= holdTime)
    {
      emergencyMode = !emergencyMode;

      if(emergencyMode)
      {
        Serial.println(
          "******** EMERGENCY ACTIVATED ********"
        );

        client.publish(
          "coldchain/emergency",
          "EMERGENCY ON"
        );
      }
      else
      {
        Serial.println(
          "******** EMERGENCY CLEARED ********"
        );

        client.publish(
          "coldchain/emergency",
          "EMERGENCY OFF"
        );
      }

      buttonPressed = false;

      delay(1000);
    }
  }
  else
  {
    buttonPressed = false;
  }
}

// ================= ULTRASONIC =================
float getDistance()
{
  digitalWrite(TRIG_PIN, LOW);

  delayMicroseconds(5);

  digitalWrite(TRIG_PIN, HIGH);

  delayMicroseconds(10);

  digitalWrite(TRIG_PIN, LOW);

  long duration =
      pulseIn(ECHO_PIN,
              HIGH,
              30000);

  if(duration == 0)
    return -1;

  float distance =
      duration * 0.034 / 2;

  if(distance < 1 || distance > 15)
    return -1;

  return distance;
}

// ================= TPMS =================
void runTPMS()
{
  Serial.println("TPMS RUNNING");

  float temp =
      bmp.readTemperature();

  float pressure =
      (bmp.readPressure() / 100.0)
      * 0.0145038;

  for(int i = 0; i < 4; i++)
  {
    String status = "Normal";

    if(pressure > 13.8)
      status = "High Pressure";

    else if(pressure < 13.0)
      status = "Low Pressure";

    if(temp > 50)
      status = "High Temperature";

    Serial.print("Tire ");

    Serial.print(i + 1);

    Serial.print(" Temp:");

    Serial.print(temp);

    Serial.print(" Pressure:");

    Serial.print(pressure);

    Serial.print(" Status:");

    Serial.println(status);

    client.publish(
      ("coldchain/tire" +
       String(i+1) +
       "/temp").c_str(),

      String(temp,2).c_str()
    );

    client.publish(
      ("coldchain/tire" +
       String(i+1) +
       "/pressure").c_str(),

      String(pressure,2).c_str()
    );

    client.publish(
      ("coldchain/tire" +
       String(i+1) +
       "/status").c_str(),

      status.c_str()
    );
  }
}

// ================= FUEL SYSTEM =================
void runFuelSystem()
{
  float distance = getDistance();

  if(distance < 0)
  {
    Serial.println(
      "Fuel Sensor Error"
    );

    return;
  }

  client.publish(
    "coldchain/fuel/distance",
    String(distance,2).c_str()
  );

  String fuelStatus;

  if(distance <= tankFullDistance)
  {
    fuelStatus = "Tank Full";
  }
  else if(distance >= tankEmptyDistance)
  {
    fuelStatus =
        "LOW FUEL WARNING";

    client.publish(
      "coldchain/alerts/fuel",
      "LOW FUEL"
    );

    warningBuzzerActive = true;

    warningBuzzerStart = millis();
  }
  else
  {
    fuelStatus = "Normal";
  }

  Serial.print("Fuel Distance: ");

  Serial.println(distance);

  Serial.print("Fuel Status: ");

  Serial.println(fuelStatus);

  client.publish(
    "coldchain/fuel/status",
    fuelStatus.c_str()
  );
}

// ================= DHT11 =================
void runColdChainMonitor()
{
  float temperature =
      dht.readTemperature();

  float humidity =
      dht.readHumidity();

  if(isnan(temperature) ||
     isnan(humidity))
  {
    Serial.println(
      "DHT11 Read Failed"
    );

    return;
  }

  Serial.print(
    "Cold Storage Temp: "
  );

  Serial.println(temperature);

  Serial.print("Humidity: ");

  Serial.println(humidity);

  client.publish(
    "coldchain/storage/temperature",
    String(temperature,2).c_str()
  );

  client.publish(
    "coldchain/storage/humidity",
    String(humidity,2).c_str()
  );

  // TEMPERATURE ALERT
  if(temperature > 8)
  {
    Serial.println(
      "TEMPERATURE EXCEEDED SAFE LIMIT"
    );

    client.publish(
      "coldchain/alerts/temperature",
      "TEMPERATURE EXCEEDED SAFE LIMIT"
    );

    warningBuzzerActive = true;

    warningBuzzerStart = millis();
  }

  // HUMIDITY ALERT
  if(humidity > 70)
  {
    Serial.println(
      "HIGH HUMIDITY ALERT"
    );

    client.publish(
      "coldchain/alerts/humidity",
      "HIGH HUMIDITY ALERT"
    );

    warningBuzzerActive = true;

    warningBuzzerStart = millis();
  }
}

// ================= GPS =================
void runGPS()
{
  while(gpsSerial.available())
  {
    gps.encode(
      gpsSerial.read()
    );
  }

  float lat, lng;

  if(gps.location.isValid())
  {
    lat = gps.location.lat();

    lng = gps.location.lng();
  }
  else
  {
    lat = defaultLat;

    lng = defaultLng;
  }

  Serial.print("Latitude: ");

  Serial.println(lat, 6);

  Serial.print("Longitude: ");

  Serial.println(lng, 6);

  client.publish(
    "coldchain/gps/latitude",
    String(lat,6).c_str()
  );

  client.publish(
    "coldchain/gps/longitude",
    String(lng,6).c_str()
  );
}

// ================= SETUP =================
void setup()
{
  Serial.begin(115200);

  // Ultrasonic
  pinMode(TRIG_PIN, OUTPUT);

  pinMode(ECHO_PIN, INPUT);

  // Switches
  pinMode(
      ENGINE_SWITCH_PIN,
      INPUT_PULLDOWN
  );

  pinMode(
      SOS_BUTTON_PIN,
      INPUT
  );

  // Buzzers
  pinMode(BUZZER1_PIN, OUTPUT);

  pinMode(BUZZER2_PIN, OUTPUT);

  digitalWrite(BUZZER1_PIN, LOW);

  digitalWrite(BUZZER2_PIN, LOW);

  // I2C
  Wire.begin(
      SDA_PIN,
      SCL_PIN
  );

  // BMP180
  if(!bmp.begin())
  {
    Serial.println(
      "BMP180 NOT DETECTED"
    );
  }
  else
  {
    Serial.println(
      "BMP180 CONNECTED"
    );
  }

  // GPS
  gpsSerial.begin(
      9600,
      SERIAL_8N1,
      GPS_RX,
      GPS_TX
  );

  // DHT11
  dht.begin();

  // WIFI
  WiFi.begin(
      ssid,
      password
  );

  Serial.print(
      "Connecting WiFi"
  );

  while(WiFi.status() != WL_CONNECTED)
  {
    delay(500);

    Serial.print(".");
  }

  Serial.println(
      "\nWiFi Connected"
  );

  Serial.print(
      "IP Address: "
  );

  Serial.println(
      WiFi.localIP()
  );

  // MQTT
  client.setServer(
      mqtt_server,
      1883
  );
}

// ================= LOOP =================
void loop()
{
  // MQTT
  if(!client.connected())
  {
    reconnect();
  }
  else
  {
    client.loop();
  }

  // SOS
  checkSOS();

  // BUZZERS
  runWarningBuzzer();

  runEmergencySiren();

  // PUBLISH EVERY 3 SEC
  if(millis() - lastPublish > 3000)
  {
    client.publish(
      "coldchain/status",
      "ONLINE"
    );

    // GPS ALWAYS ACTIVE
    runGPS();

    // COLD CHAIN ALWAYS ACTIVE
    runColdChainMonitor();

    int switchState =
      digitalRead(
        ENGINE_SWITCH_PIN
      );

    // ================= ENGINE ON =================
    if(switchState == HIGH)
    {
      Serial.println(
        "\nVEHICLE RUNNING"
      );

      client.publish(
        "coldchain/vehicle/status",
        "RUNNING"
      );

      // TPMS
      runTPMS();

      // FUEL
      runFuelSystem();
    }

    // ================= ENGINE OFF =================
    else
    {
      Serial.println(
        "\nVEHICLE STOPPED"
      );

      client.publish(
        "coldchain/vehicle/status",
        "STOPPED"
      );

      // FUEL STILL ACTIVE
      runFuelSystem();
    }

    lastPublish = millis();
  }
}