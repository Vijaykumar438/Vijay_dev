"use client";

export function GradientBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top-right blob */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20 dark:opacity-10 animate-blob"
        style={{
          background:
            "radial-gradient(circle, var(--gradient-start) 0%, transparent 70%)",
        }}
      />
      {/* Bottom-left blob */}
      <div
        className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 dark:opacity-10 animate-blob"
        style={{
          background:
            "radial-gradient(circle, var(--gradient-mid) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />
      {/* Center-right blob */}
      <div
        className="absolute top-1/2 -right-20 w-[400px] h-[400px] rounded-full opacity-15 dark:opacity-[0.07] animate-blob"
        style={{
          background:
            "radial-gradient(circle, var(--gradient-end) 0%, transparent 70%)",
          animationDelay: "4s",
        }}
      />
    </div>
  );
}
