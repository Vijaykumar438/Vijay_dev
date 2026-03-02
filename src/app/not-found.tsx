"use client";

import { motion } from "framer-motion";
import { Home, ArrowLeft, Search, Ghost } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GradientBlobs } from "@/components/effects/GradientBlobs";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <GradientBlobs />

      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">
        {/* Animated 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <h1 className="text-[10rem] sm:text-[14rem] font-black leading-none gradient-text select-none">
              404
            </h1>
            {/* Floating ghost */}
            <motion.div
              className="absolute top-4 -right-6 sm:top-8 sm:-right-10"
              animate={{
                y: [-8, 8, -8],
                rotate: [-5, 5, -5],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Ghost className="h-12 w-12 sm:h-16 sm:w-16 text-accent opacity-60" />
            </motion.div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-4 mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Oops! Page not found
          </h2>
          <p className="text-foreground-secondary text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Looks like this route doesn&apos;t exist. Maybe it was moved, or you
            mistyped the URL. Let&apos;s get you back on track.
          </p>
        </motion.div>

        {/* Animated code block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-10 mx-auto max-w-sm"
        >
          <div className="rounded-xl border border-card-border bg-card p-4 text-left font-mono text-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-foreground-secondary">
                terminal
              </span>
            </div>
            <p className="text-foreground-secondary">
              <span className="text-accent">$</span> curl vijay.dev
              <span className="gradient-text">/this-page</span>
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="text-red-400 mt-1"
            >
              Error 404: Route not found
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="text-foreground-secondary mt-1"
            >
              <span className="text-accent">$</span>{" "}
              <span className="animate-pulse">▌</span>
            </motion.p>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/">
            <Button variant="primary" size="lg" icon={<Home className="h-5 w-5" />}>
              Back to Home
            </Button>
          </Link>
          <Link href="/#contact">
            <Button
              variant="secondary"
              size="lg"
              icon={<Search className="h-5 w-5" />}
            >
              Contact Me
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
