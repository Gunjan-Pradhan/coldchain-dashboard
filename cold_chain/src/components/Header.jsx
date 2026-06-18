import { Wifi, WifiOff } from "lucide-react";

export function Header({ isConnected, systemStatus }) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-cyan-500/20 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              COLD CHAIN INTEGRITY TRACKER
            </h1>
            <p className="text-gray-400 text-sm mt-1">Fleet-Wide Real-Time Monitoring System</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-gray-500">SYSTEM STATUS</p>
              <p className={`text-sm font-semibold ${systemStatus === "SECURE" ? "text-green-400" : "text-red-400"}`}>
                {systemStatus}
              </p>
            </div>
            <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-lg border border-cyan-500/20">
              {isConnected ? (
                <>
                  <Wifi className="w-5 h-5 text-green-400 animate-pulse" />
                  <span className="text-sm font-semibold text-green-400">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-5 h-5 text-red-400" />
                  <span className="text-sm font-semibold text-red-400">Disconnected</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
