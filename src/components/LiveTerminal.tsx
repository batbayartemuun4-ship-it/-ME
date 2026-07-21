import { useState, useEffect, useRef } from "react";
import { Terminal, Shield, RefreshCw, Flame, User } from "lucide-react";

interface LogEntry {
  id: string;
  time: string;
  type: "buy" | "dev" | "system" | "whale";
  message: string;
}

export default function LiveTerminal() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const mockMessages = [
    { type: "buy", message: "🔥 NEW BUY: 4.8 SOL ($792) - Based degen apeing in!" },
    { type: "dev", message: "🚬 Dev: 'floor is holding solid. taking another drag of my cigarette...'" },
    { type: "buy", message: "🚀 BUY: 12.2 SOL ($2,013) - Green candle incoming!" },
    { type: "system", message: "🛡️ VC Dumpers blocked: Liquidity locked 100%. No VC dumpers allowed here!" },
    { type: "whale", message: "🐳 WHALE INCOMING: 32.5 SOL ($5,362) ape in. Chat is spamming 🚬🚬🚬!" },
    { type: "dev", message: "🚬 Dev: 'No roadmap. No fake promises. Just cigarettes, holding, and absolute vibes.'" },
    { type: "buy", message: "🔥 BUY: 1.5 SOL ($248) - Small bag apeing in!" },
    { type: "system", message: "💎 HODLer milestone: 4,892 active diamond hands holding $ME!" },
    { type: "buy", message: "🚀 BUY: 8.9 SOL ($1,468) - Moving up the pump.fun ladder!" },
    { type: "dev", message: "🚬 Dev: 'my girlfriend told me to stop smoking. I bought more $ME instead.'" },
    { type: "whale", message: "🐳 WHALE ALERT: 48.0 SOL ($7,920) - 'JUST BOUGHT THE DIP! $ME TO THE MOON!'" },
    { type: "system", message: "⚡ Solana Public WS: Connection established. wss://api.mainnet-beta.solana.com" },
  ];

  useEffect(() => {
    // Set initial logs
    const initialLogs: LogEntry[] = [
      {
        id: "init-1",
        time: getFormattedTime(),
        type: "system",
        message: "⚡ Connecting to Solana Mainnet WebSocket (wss://api.mainnet-beta.solana.com)...",
      },
      {
        id: "init-2",
        time: getFormattedTime(),
        type: "system",
        message: "📡 Listening to Pump.fun Program: 6EF8rrecthR5Dkzon8Nwu78hRwuALtgc92sPBsMoYPr...",
      },
      {
        id: "init-3",
        time: getFormattedTime(),
        type: "dev",
        message: "🚬 Dev has connected. Current Status: Smoking & Holding the Floor.",
      },
    ];
    setLogs(initialLogs);

    // Set up log generator
    const interval = setInterval(() => {
      const randomMsg = mockMessages[Math.floor(Math.random() * mockMessages.length)];
      const newLog: LogEntry = {
        id: Math.random().toString(),
        time: getFormattedTime(),
        type: randomMsg.type as any,
        message: randomMsg.message,
      };

      setLogs((prev) => [...prev.slice(-30), newLog]); // Keep last 30 logs
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom disabled as requested by user to allow manual scrolling
  function getFormattedTime() {
    const now = new Date();
    return now.toTimeString().split(" ")[0];
  }

  const getLogColor = (type: string) => {
    switch (type) {
      case "buy":
        return "text-[#00FF66]";
      case "whale":
        return "text-cyan-400 font-bold";
      case "dev":
        return "text-amber-400 font-mono italic";
      case "system":
        return "text-neutral-400";
      default:
        return "text-white";
    }
  };

  return (
    <div className="w-full bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden shadow-[0_0_25px_rgba(0,0,0,0.8)]">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-[#00FF66]" />
          <span className="text-xs font-mono font-bold text-neutral-300 tracking-wider">
            SOLANA LIVE TRANSACTION FEED
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-[#00FF66]">LIVE</span>
        </div>
      </div>

      {/* Terminal Log Output */}
      <div className="p-4 h-64 overflow-y-auto font-mono text-xs leading-relaxed space-y-1.5 scrollbar-thin scrollbar-thumb-neutral-800">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 group hover:bg-neutral-900/50 p-0.5 rounded transition-colors">
            <span className="text-neutral-600 select-none">[{log.time}]</span>
            <span className={getLogColor(log.type)}>{log.message}</span>
          </div>
        ))}
      </div>

      {/* Terminal Footer Info */}
      <div className="px-4 py-2 bg-neutral-900 border-t border-neutral-800 flex justify-between items-center text-[10px] font-mono text-neutral-500">
        <div className="flex items-center gap-1">
          <Shield size={10} className="text-[#00FF66]" />
          <span>No VCs. 100% Locked.</span>
        </div>
        <div>
          <span>Scroll Speed: Dynamic</span>
        </div>
      </div>
    </div>
  );
}
