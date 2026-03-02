"use client";

import { motion } from "framer-motion";

export function TechAvatar({ size = "lg" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { container: "h-32 w-32", text: "text-4xl", ring: "-inset-2" },
    md: { container: "h-48 w-48 sm:h-56 sm:w-56", text: "text-6xl", ring: "-inset-3" },
    lg: {
      container: "h-64 w-64 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]",
      text: "text-7xl sm:text-8xl",
      ring: "-inset-4",
    },
  };

  const s = sizes[size];

  return (
    <div className="relative">
      {/* Outer glow */}
      <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end opacity-20 blur-2xl animate-pulse-glow" />

      {/* Rotating ring */}
      <motion.div
        className={`absolute ${s.ring} rounded-full`}
        style={{
          background:
            "conic-gradient(from 0deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end), var(--gradient-start))",
          padding: "3px",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
      >
        <div className="h-full w-full rounded-full bg-background" />
      </motion.div>

      {/* Avatar container */}
      <div
        className={`relative ${s.container} rounded-full overflow-hidden border-2 border-accent/20 shadow-2xl bg-gradient-to-br from-background to-background-secondary flex items-center justify-center`}
      >
        {/* Grid pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-accent"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating code symbols */}
        <div className="absolute inset-0 overflow-hidden">
          {["</>", "{}", "AI", "++", "01", "fn"].map((symbol, i) => (
            <motion.span
              key={symbol}
              className="absolute text-accent/15 font-mono text-xs font-bold select-none"
              style={{
                top: `${15 + i * 14}%`,
                left: `${10 + (i % 3) * 30}%`,
              }}
              animate={{
                y: [-8, 8, -8],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + i * 0.5,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            >
              {symbol}
            </motion.span>
          ))}
        </div>

        {/* Central avatar icon */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          {/* Stylized "V" monogram */}
          <motion.div
            className={`${s.text} font-black gradient-text leading-none`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            V
          </motion.div>

          {/* Animated underline */}
          <motion.div
            className="h-1 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end"
            animate={{ width: ["40%", "80%", "40%"] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            style={{ width: "60%" }}
          />

          {/* Terminal cursor blink */}
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs font-mono text-accent/60">~/dev</span>
            <motion.span
              className="inline-block w-2 h-4 bg-accent"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
          </div>
        </div>
      </div>

      {/* Orbiting dots */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-3 w-3 rounded-full"
          style={{
            background: `linear-gradient(135deg, var(--gradient-start), var(--gradient-${i === 0 ? "mid" : i === 1 ? "end" : "start"}))`,
            top: "50%",
            left: "50%",
          }}
          animate={{
            x: [
              Math.cos((i * 2 * Math.PI) / 3) * 140,
              Math.cos((i * 2 * Math.PI) / 3 + Math.PI) * 140,
              Math.cos((i * 2 * Math.PI) / 3) * 140,
            ],
            y: [
              Math.sin((i * 2 * Math.PI) / 3) * 140,
              Math.sin((i * 2 * Math.PI) / 3 + Math.PI) * 140,
              Math.sin((i * 2 * Math.PI) / 3) * 140,
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            delay: i * 0.5,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
