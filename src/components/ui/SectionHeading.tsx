"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export function SectionHeading({
  title,
  subtitle,
  badge,
  align = "center",
  children,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12 md:mb-16", align === "center" ? "text-center" : "text-left")}
    >
      {badge && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full border border-accent/30 bg-accent-light text-accent"
        >
          {badge}
        </motion.span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
        {title.split(" ").map((word, i) =>
          i === title.split(" ").length - 1 ? (
            <span key={i} className="gradient-text">
              {" "}
              {word}
            </span>
          ) : (
            <span key={i}> {word}</span>
          )
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-foreground-secondary text-lg mx-auto">
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  );
}
