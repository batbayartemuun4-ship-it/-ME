import React, { useState, useRef, useEffect, DragEvent, ChangeEvent } from "react";
import { Upload, Image as ImageIcon, Flame, RefreshCw } from "lucide-react";

export default function SmokingGuy() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [smokeParticles, setSmokeParticles] = useState<{ id: number; x: number; delay: number; duration: number }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generate random smoke particles
  useEffect(() => {
    const particles = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: 45 + Math.random() * 15, // center around cigarette tip
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 3,
    }));
    setSmokeParticles(particles);
  }, [imageSrc]);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const url = URL.createObjectURL(file);
      setImageSrc(url);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setImageSrc(url);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetImage = () => {
    setImageSrc(null);
  };

  return (
    <div className="relative w-full max-w-sm aspect-square mx-auto">
      {/* Glow background effect */}
      <div className="absolute inset-0 bg-[#00FF66]/10 rounded-2xl blur-2xl animate-pulse" />

      {/* Main Container */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative w-full h-full bg-neutral-900 border-2 rounded-2xl overflow-hidden flex flex-col items-center justify-center transition-all duration-300 ${
          isDragging
            ? "border-[#00FF66] bg-neutral-800 scale-102"
            : "border-neutral-800 hover:border-[#00FF66]/50 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {imageSrc ? (
          /* Custom Uploaded Image with Cyberpunk Green Filter */
          <div className="relative w-full h-full group">
            <img
              src={imageSrc}
              alt="Based Degen Smoking"
              className="w-full h-full object-cover filter contrast-125 brightness-90 grayscale sepia hue-rotate-[100deg] saturate-200 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Dark vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 bg-[#00FF66]/10 mix-blend-color-dodge pointer-events-none" />

            {/* Hover Actions */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-3 transition-opacity duration-300">
              <button
                onClick={triggerFileInput}
                className="px-4 py-2 bg-[#00FF66] text-black font-bold rounded-lg text-sm hover:bg-[#00FF66]/80 flex items-center gap-2 cursor-pointer transition-colors shadow-[0_0_15px_rgba(0,255,102,0.4)]"
              >
                <Upload size={16} />
                Change Image
              </button>
              <button
                onClick={resetImage}
                className="px-4 py-2 bg-neutral-800 text-neutral-300 font-bold rounded-lg text-sm hover:bg-neutral-700 flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw size={16} />
                Reset Mascot
              </button>
            </div>
          </div>
        ) : (
          /* Default Highly Stylized SVG based-degen Smoking Guy resembling the user's actual photo */
          <div className="relative w-full h-full flex flex-col items-center justify-between p-6">
            {/* Stylized Vector Portrait of Batbayar */}
            <div className="w-full h-full flex items-center justify-center relative">
              <svg
                viewBox="0 0 200 200"
                className="w-4/5 h-4/5 text-neutral-400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Glowing Aura Behind Head */}
                <circle cx="100" cy="100" r="65" fill="#00FF66" fillOpacity="0.03" />
                <circle cx="100" cy="100" r="50" stroke="#00FF66" strokeWidth="1.5" strokeOpacity="0.15" strokeDasharray="4 4" className="animate-spin" style={{ transformOrigin: '100px 100px', animationDuration: '20s' }} />

                {/* Shirtless Shoulders & Chest outline (matches the photo) */}
                <path
                  d="M40 190 C45 160, 65 145, 90 145 C95 145, 105 145, 110 145 C135 145, 155 160, 160 190"
                  fill="#141414"
                  stroke="#00FF66"
                  strokeWidth="2"
                  strokeOpacity="0.6"
                />
                
                {/* Neck */}
                <path
                  d="M82 120 L82 150 L118 150 L118 120"
                  fill="#181818"
                  stroke="#00FF66"
                  strokeWidth="2"
                  strokeOpacity="0.4"
                />

                {/* Face Contour */}
                <path
                  d="M62 65 C62 65, 54 110, 62 125 C70 140, 85 146, 100 146 C115 146, 130 140, 138 125 C146 110, 138 65, 138 65"
                  fill="#1a1a1a"
                  stroke="#00FF66"
                  strokeWidth="2.5"
                />

                {/* Messy High-Volume Hair (matches Batbayar's fluffy messy hair from photo) */}
                <path
                  d="M52 65 C48 55, 42 45, 52 35 C58 28, 70 24, 85 22 C95 20, 110 21, 120 25 C135 30, 148 26, 154 38 C158 48, 148 58, 146 66 C152 68, 156 75, 152 82 C148 88, 142 86, 138 85 C140 92, 135 102, 128 104 C122 106, 118 98, 118 98 C115 106, 102 108, 95 105 C90 102, 92 95, 92 95 C88 102, 78 105, 72 102 C68 98, 70 90, 70 90 C65 96, 56 94, 52 88 C48 82, 54 74, 54 74 C48 74, 46 68, 52 65 Z"
                  fill="#111111"
                  stroke="#00FF66"
                  strokeWidth="1.5"
                  strokeOpacity="0.5"
                />

                {/* Stylized Hair Strands on top */}
                <path d="M75 22 C70 15, 62 18, 65 24" stroke="#00FF66" strokeWidth="1" strokeOpacity="0.4" />
                <path d="M98 21 C98 12, 90 14, 94 20" stroke="#00FF66" strokeWidth="1" strokeOpacity="0.4" />
                <path d="M125 24 C130 15, 138 18, 132 26" stroke="#00FF66" strokeWidth="1" strokeOpacity="0.4" />

                {/* Eyes - Cool, slightly squinting, looking directly at the camera (from photo) */}
                {/* Left Eye */}
                <path
                  d="M72 82 C75 80, 82 80, 85 82"
                  stroke="#00FF66"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Right Eye */}
                <path
                  d="M115 82 C118 80, 125 80, 128 82"
                  stroke="#00FF66"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Determined Eyebrows */}
                <path d="M70 76 C74 74, 82 74, 86 77" stroke="#00FF66" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M114 77 C118 74, 126 74, 130 76" stroke="#00FF66" strokeWidth="1.5" strokeLinecap="round" />

                {/* Nose (straight down) */}
                <path
                  d="M97 88 L97 104 L103 104 L103 88"
                  stroke="#00FF66"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                />

                {/* Mouth slightly open holding the cigarette */}
                <path
                  d="M86 116 C92 120, 108 120, 114 116"
                  stroke="#00FF66"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* The Right Hand up to his mouth (matching the photo exactly) */}
                {/* Index & Middle fingers pinching the cigarette */}
                <path
                  d="M112 145 C112 145, 115 110, 106 112 C100 114, 102 125, 108 132 C102 128, 92 118, 86 122 C82 125, 94 138, 104 145"
                  fill="#1d1d1d"
                  stroke="#00FF66"
                  strokeWidth="2"
                  className="shadow-glow"
                />

                {/* Cigarette held between fingers near mouth */}
                <g transform="translate(74, 116) rotate(-8)">
                  {/* Cigarette Body */}
                  <rect
                    x="0"
                    y="-3"
                    width="28"
                    height="5"
                    rx="0.5"
                    fill="#FFFFFF"
                    stroke="#111111"
                    strokeWidth="0.8"
                  />
                  {/* Cigarette Filter */}
                  <rect
                    x="18"
                    y="-3"
                    width="10"
                    height="5"
                    fill="#D9A05B"
                  />
                  {/* Burning Ash Tip */}
                  <circle
                    cx="1"
                    cy="-0.5"
                    r="2.2"
                    fill="#FF3300"
                    className="animate-pulse"
                  />
                  <circle
                    cx="1"
                    cy="-0.5"
                    r="1.2"
                    fill="#FFAA00"
                  />
                </g>
              </svg>

              {/* Upload CTA when hovering default SVG */}
              <button
                onClick={triggerFileInput}
                className="absolute inset-0 m-auto w-44 h-12 bg-neutral-950/90 border border-[#00FF66]/30 hover:border-[#00FF66] rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-[#00FF66] shadow-[0_0_15px_rgba(0,0,0,0.9)] opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
              >
                <Upload size={14} />
                Upload Your Photo!
              </button>
            </div>

            {/* Small helper info at bottom of card */}
            <div className="text-[10px] text-neutral-500 font-mono text-center flex items-center gap-1 select-none">
              <ImageIcon size={10} />
              Drag & drop/Click to swap with your smoking-guy picture
            </div>
          </div>
        )}

        {/* Dynamic Animated Rising Smoke Particles! */}
        <div className="absolute bottom-[28%] left-[22%] pointer-events-none w-[80px] h-[150px] overflow-hidden">
          {smokeParticles.map((particle) => (
            <div
              key={particle.id}
              className="absolute bottom-0 bg-[#00FF66]/15 rounded-full blur-sm"
              style={{
                left: `${particle.x}%`,
                width: "8px",
                height: "8px",
                animation: `smokeRise ${particle.duration}s infinite linear`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>

        {/* CSS Smoke Rise Keyframes */}
        <style>{`
          @keyframes smokeRise {
            0% {
              transform: translateY(0) scale(1) translateX(0);
              opacity: 0;
            }
            10% {
              opacity: 0.6;
            }
            50% {
              transform: translateY(-50px) scale(2.5) translateX(-10px);
              opacity: 0.3;
            }
            100% {
              transform: translateY(-120px) scale(4) translateX(-25px);
              opacity: 0;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
