import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Copy,
  Check,
  Flame,
  Coins,
  ShieldCheck,
  TrendingUp,
  Volume2,
  VolumeX,
  Send,
  MessageSquare,
  Sparkles,
  Zap,
  Info,
  ExternalLink,
  ChevronRight,
  Heart
} from "lucide-react";
import SmokingGuy from "./components/SmokingGuy";
import LiveTerminal from "./components/LiveTerminal";

export default function App() {
  const contractAddress = "MEco1nZ8xP9qW7bDsMoYPr6EF8rrecthR5Dkzon8Nw";
  const [copied, setCopied] = useState(false);
  const [cigsSmoked, setCigsSmoked] = useState(420);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cigFeedback, setCigFeedback] = useState("");
  const [activeTab, setActiveTab] = useState("hero");

  // Safe localStorage helper to prevent crashes in sandboxed iframes
  const safeLocalStorage = {
    getItem: (key: string): string | null => {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        console.warn("localStorage is not accessible in this environment:", e);
        return null;
      }
    },
    setItem: (key: string, value: string): void => {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        console.warn("localStorage is not accessible in this environment:", e);
      }
    }
  };

  // Load persistence for Cigarettes
  useEffect(() => {
    const saved = safeLocalStorage.getItem("me_cigs_smoked");
    if (saved) {
      setCigsSmoked(parseInt(saved, 10));
    } else {
      // Set random starting count
      const startValue = 420 + Math.floor(Math.random() * 200);
      setCigsSmoked(startValue);
      safeLocalStorage.setItem("me_cigs_smoked", startValue.toString());
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      playDegenSound(0.12, 880); // higher pitch beep
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const playDegenSound = (duration: number, frequency: number) => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context might be blocked
    }
  };

  const handleSmokeCig = () => {
    const newCount = cigsSmoked + 1;
    setCigsSmoked(newCount);
    safeLocalStorage.setItem("me_cigs_smoked", newCount.toString());
    playDegenSound(0.2, 440); // cigarette light sound frequency

    const feedbacks = [
      "🚬 Dev took a massive drag! 'HODL'!",
      "⚡ Liquidity lock key tossed in the bin!",
      "🟢 Green candle activated!",
      "💪 Dev's lungs of steel are holding the floor!",
      "🚀 Community sentiment: 100% BULLISH!",
      "💎 Diamond hands reinforced!",
      "❌ VC dumpers are crying right now!",
    ];
    const randomFeedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
    setCigFeedback(randomFeedback);
    setTimeout(() => setCigFeedback(""), 3000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-[#00FF66] selection:text-black overflow-x-hidden relative">
      {/* Abstract Cyber grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-neutral-950 to-neutral-950 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Glow highlight orb */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#00FF66]/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tighter text-[#00FF66] shadow-sm select-none">
              $ME
            </span>
            <div className="h-4 w-[1px] bg-neutral-800" />
            <span className="text-[10px] font-mono font-medium bg-neutral-900 px-2.5 py-0.5 rounded-full border border-neutral-800 text-neutral-400 select-none">
              PUMP.FUN ORIGIN
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-mono font-semibold">
            <a href="#lore" className="text-neutral-400 hover:text-[#00FF66] transition-colors">LORE</a>
            <a href="#ca" className="text-neutral-400 hover:text-[#00FF66] transition-colors">CONTRACT</a>
            <a href="#tokenomics" className="text-neutral-400 hover:text-[#00FF66] transition-colors">TOKENOMICS</a>
            <a href="#terminal" className="text-neutral-400 hover:text-[#00FF66] transition-colors">LIVE FEED</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                // quick play as a gesture to enable audio context
                if (!soundEnabled) {
                  setTimeout(() => {
                    try {
                      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                      const osc = ctx.createOscillator();
                      osc.frequency.value = 600;
                      const g = ctx.createGain();
                      g.gain.value = 0.02;
                      osc.connect(g);
                      g.connect(ctx.destination);
                      osc.start();
                      osc.stop(ctx.currentTime + 0.1);
                    } catch (e) {}
                  }, 50);
                }
              }}
              className={`p-2 rounded-lg border text-xs flex items-center justify-center cursor-pointer transition-all duration-200 ${
                soundEnabled
                  ? "border-[#00FF66] text-[#00FF66] bg-[#00FF66]/5"
                  : "border-neutral-800 text-neutral-500 hover:text-neutral-300 hover:border-neutral-700"
              }`}
              title={soundEnabled ? "Mute sounds" : "Unmute degen clicks"}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <a
              href="https://t.me/+Vcx8HsaZLUk1YjU9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-neutral-800 rounded-lg text-neutral-400 hover:text-[#00FF66] hover:border-[#00FF66]/30 transition-all duration-200"
            >
              <Send size={16} />
            </a>
            <a
              href="https://x.com/BatbayarBib7r8"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-neutral-800 rounded-lg text-neutral-400 hover:text-[#00FF66] hover:border-[#00FF66]/30 transition-all duration-200 font-mono font-bold text-xs"
            >
              𝕏
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative max-w-5xl mx-auto px-4 pt-12 pb-16 md:pt-20 md:pb-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left: Text & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono font-medium text-neutral-300 mb-6 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-pulse" />
              SOLANA COIN LAUNCHED FOR REAL DEGENS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tight leading-none mb-6 relative select-none"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400">
                $ME
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] to-[#00CC52] font-extrabold ml-2 drop-shadow-[0_0_25px_rgba(0,255,102,0.3)]">
                COIN
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-neutral-400 font-medium max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              No high-tech AI roadmaps, no marketing fluff, no venture capital dumping on your heads. Just a legendary based degen, smoking a cigarette, holding the floor.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              {/* Buy Button */}
              <a
                href="https://pump.fun"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playDegenSound(0.3, 523.25)} // C5 key
                className="group relative w-full sm:w-auto min-w-[200px] px-8 py-4.5 bg-[#00FF66] text-black font-extrabold text-base rounded-xl hover:bg-[#00e059] transition-all duration-300 shadow-[0_0_30px_rgba(0,255,102,0.4)] hover:shadow-[0_0_40px_rgba(0,255,102,0.65)] hover:-translate-y-0.5 cursor-pointer text-center"
              >
                <div className="absolute inset-0 rounded-xl bg-white/20 animate-ping opacity-25 pointer-events-none" />
                <span className="flex items-center justify-center gap-2 font-mono uppercase tracking-wider">
                  BUY ON PUMP.FUN
                  <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </a>

              {/* Join Telegram */}
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playDegenSound(0.2, 587.33)} // D5 key
                className="w-full sm:w-auto min-w-[180px] px-8 py-4.5 bg-neutral-900 border border-neutral-800 hover:border-[#00FF66]/30 text-neutral-200 font-bold text-base rounded-xl hover:bg-neutral-800 transition-all duration-200 cursor-pointer text-center"
              >
                <span className="flex items-center justify-center gap-2">
                  <Send size={16} className="text-[#00FF66]" />
                  Join Telegram
                </span>
              </a>
            </motion.div>
          </div>

          {/* Hero Right: Character/Mascot Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <SmokingGuy />
          </motion.div>
        </div>
      </section>

      {/* CONTRACT ADDRESS SECTION */}
      <section id="ca" className="border-t border-b border-neutral-900 bg-neutral-950/40 py-12 relative z-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00FF66]/5 border border-[#00FF66]/20 rounded-full text-[10px] font-mono text-[#00FF66] tracking-wider uppercase mb-3 select-none">
            <Zap size={10} className="animate-bounce" /> SOLANA SMART CONTRACT CA
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-200 mb-6">
            SECURE YOUR TOKEN BEFORE THE PARABOLIC PUMP
          </h2>

          {/* CA Box */}
          <div className="relative w-full max-w-2xl mx-auto bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 group shadow-[0_0_20px_rgba(0,0,0,0.3)]">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1 overflow-hidden w-full">
              <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase select-none">
                SOLANA CONTRACT ADDRESS
              </span>
              <span className="text-xs sm:text-sm md:text-base font-mono font-bold text-[#00FF66] tracking-wider break-all select-all select-none">
                {contractAddress}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className={`w-full sm:w-auto px-6 py-3 rounded-lg font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shrink-0 ${
                copied
                  ? "bg-[#00FF66] text-black shadow-[0_0_15px_rgba(0,255,102,0.3)]"
                  : "bg-neutral-850 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 hover:border-[#00FF66]/40"
              }`}
            >
              {copied ? (
                <>
                  <Check size={14} className="stroke-[3]" />
                  COPIED TO CLIPBOARD
                </>
              ) : (
                <>
                  <Copy size={14} />
                  CLICK TO COPY CA
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-[10px] font-mono text-neutral-500">
            Verify address starts with <span className="text-neutral-400 font-bold">MEco</span> & ends with <span className="text-neutral-400 font-bold">Nw</span>. Do not send SOL directly to CA.
          </p>
        </div>
      </section>

      {/* ABOUT THE LEGEND / LORE SECTION */}
      <section id="lore" className="max-w-5xl mx-auto px-4 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Lore Details */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 text-[#00FF66] font-mono text-xs tracking-wider uppercase mb-3 font-bold select-none">
              <Sparkles size={12} /> THE AUTHENTIC LORE
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
              ABOUT THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">LEGEND</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-neutral-400 leading-relaxed font-medium">
              <p>
                There is no team of 50 fake AI consultants behind this coin. There is no multi-million venture capital fund ready to dump 150 million tokens on your head while you sleep.
              </p>
              <p className="border-l-2 border-[#00FF66] pl-4 italic text-neutral-300">
                "Just a based degen smoking a cig. No fake AI roadmap, no VC dumpers. Dev is holding the floor. Just pure vibes."
              </p>
              <p>
                We live and breathe late-night charts, cold cups of coffee, and continuous chains of cigarettes. This is a community project created for real survivors of the Solana trenches. You either hold $ME with pride, or you let the dumpers win. 
              </p>
            </div>
          </div>

          {/* Degen interactive element: Smoke Counter */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center text-center shadow-[0_0_25px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-mono font-extrabold text-neutral-500 tracking-wider mb-2 uppercase select-none">
                DEGEN FLOOR VIBE INTEGRATION
              </span>
              <h3 className="text-xl font-black text-neutral-200 mb-4 uppercase">
                LIGHT ONE FOR THE DEV
              </h3>

              <div className="w-24 h-24 rounded-full bg-neutral-950 border border-neutral-800 flex flex-col items-center justify-center mb-4 shadow-[inset_0_0_15px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                <Flame size={28} className="text-amber-500 group-hover:scale-110 transition-transform animate-pulse" />
                <span className="text-xs font-mono font-bold text-neutral-400 mt-1 select-none">
                  FIRED UP
                </span>
              </div>

              {/* Live counter */}
              <div className="text-3xl font-black font-mono text-[#00FF66] mb-1 select-none tracking-tight">
                {cigsSmoked.toLocaleString()}
              </div>
              <div className="text-xs font-mono text-neutral-500 mb-6 uppercase select-none">
                Cigarettes smoked by Dev & community
              </div>

              <button
                onClick={handleSmokeCig}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-sm rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.25)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer uppercase tracking-wider"
              >
                🚬 LIGHT ANOTHER CIG
              </button>

              {/* Dynamic feedback banner */}
              <div className="h-6 mt-4 flex items-center justify-center">
                {cigFeedback && (
                  <span className="text-xs font-mono font-bold text-[#00FF66] animate-bounce">
                    {cigFeedback}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOKENOMICS SECTION */}
      <section id="tokenomics" className="border-t border-b border-neutral-900 bg-neutral-950/60 py-16 sm:py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono font-bold text-[#00FF66] mb-3 select-none">
              <Coins size={12} /> PURE VALUE DISTRIBUTION
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              $ME TOKENOMICS
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-medium">
              We designed this token with a single-objective design blueprint: 100% fair and resilient distribution for the street traders.
            </p>
          </div>

          {/* Simple 3 boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Box 1: Tax */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center text-center hover:border-[#00FF66]/30 transition-all duration-350 group hover:shadow-[0_0_25px_rgba(0,255,102,0.05)]">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 text-[#00FF66] mb-5 group-hover:bg-[#00FF66]/5 group-hover:border-[#00FF66]/30 transition-colors">
                <Coins size={22} className="group-hover:rotate-12 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-neutral-300 mb-2 uppercase font-mono">
                0% Tax
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-medium">
                No buying tax, no selling tax. Keep 100% of your gains when the chart breaks through the ceiling. Direct and pure.
              </p>
            </div>

            {/* Box 2: Liquidity */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center text-center hover:border-[#00FF66]/30 transition-all duration-350 group hover:shadow-[0_0_25px_rgba(0,255,102,0.05)]">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 text-[#00FF66] mb-5 group-hover:bg-[#00FF66]/5 group-hover:border-[#00FF66]/30 transition-colors">
                <ShieldCheck size={22} className="group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-neutral-300 mb-2 uppercase font-mono">
                Liquidity Locked
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-medium">
                Pump.fun mechanism guarantees liquidity pool is locked permanently. No developers, VCs, or engineers have access. 100% rugged-proof.
              </p>
            </div>

            {/* Box 3: Community */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center text-center hover:border-[#00FF66]/30 transition-all duration-350 group hover:shadow-[0_0_25px_rgba(0,255,102,0.05)]">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 text-[#00FF66] mb-5 group-hover:bg-[#00FF66]/5 group-hover:border-[#00FF66]/30 transition-colors">
                <TrendingUp size={22} className="group-hover:translate-y-[-2px] transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-neutral-300 mb-2 uppercase font-mono">
                100% Community
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-medium">
                The community drives the ship. No central server or controller dictates directions. Just shared cigarettes, collective action, and real vibes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE SOLANA TERMINAL FEED */}
      <section id="terminal" className="max-w-4xl mx-auto px-4 py-16 sm:py-24 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono font-bold text-neutral-400 mb-3 select-none">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> SOLANA DEGEN DATA STREAM
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
            WS SNAPSHOT: TRANSACTION LOGS
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-mono font-semibold max-w-xl mx-auto">
            Direct live snapshot stream listening to the Pump.fun network. Green candles signify immediate $ME buy-ins!
          </p>
        </div>

        <LiveTerminal />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center justify-center text-center">
          {/* Logo Name */}
          <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400 mb-4 select-none">
            $ME <span className="text-[#00FF66]">COIN</span>
          </div>

          <p className="text-xs text-neutral-500 font-mono max-w-md leading-relaxed mb-6">
            $ME has no association with traditional financial entities. It is a meme coin built for pure entertainment, based sentiment, and cigarette-burning vibes on Solana. Trade wisely and always degen responsibly.
          </p>

          {/* Social Icons inside Footer */}
          <div className="flex items-center gap-4 mb-8">
            <a
              href="https://t.me/+Vcx8HsaZLUk1YjU9"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playDegenSound(0.1, 700)}
              className="px-5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-full hover:border-[#00FF66]/40 hover:text-[#00FF66] text-xs font-semibold font-mono flex items-center gap-1.5 transition-all duration-200"
            >
              <Send size={12} className="text-[#00FF66]" /> TELEGRAM
            </a>
            <a
              href="https://x.com/BatbayarBib7r8"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playDegenSound(0.1, 750)}
              className="px-5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-full hover:border-[#00FF66]/40 hover:text-[#00FF66] text-xs font-semibold font-mono flex items-center gap-1.5 transition-all duration-200"
            >
              <span className="font-bold">𝕏</span> TWITTER
            </a>
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playDegenSound(0.1, 800)}
              className="px-5 py-2.5 bg-[#00FF66]/5 border border-[#00FF66]/20 text-[#00FF66] rounded-full hover:bg-[#00FF66] hover:text-black text-xs font-semibold font-mono flex items-center gap-1.5 transition-all duration-200"
            >
              <ExternalLink size={12} /> PUMP.FUN
            </a>
          </div>

          <div className="text-[10px] font-mono text-neutral-600 flex items-center gap-1 select-none">
            <span>© 2026 $ME Coin. Created by Degens, for Degens with</span>
            <Heart size={10} className="fill-[#00FF66] text-[#00FF66] inline animate-pulse" />
          </div>
        </div>
      </footer>
    </div>
  );
}
