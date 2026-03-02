"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import { personalInfo, navItems } from "@/lib/data";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-background-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-gradient-start to-gradient-mid text-white font-bold text-lg">
                V
              </div>
              <span className="font-bold text-lg text-foreground">
                Vijay<span className="gradient-text">.dev</span>
              </span>
            </div>
            <p className="text-sm text-foreground-secondary leading-relaxed max-w-xs">
              Software Engineer passionate about AI, C++ development, and industrial automation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-foreground-secondary hover:text-accent transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Get in Touch
            </h3>
            <div className="space-y-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="block text-sm text-foreground-secondary hover:text-accent transition-colors"
              >
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="block text-sm text-foreground-secondary hover:text-accent transition-colors"
              >
                {personalInfo.phone}
              </a>
              <p className="text-sm text-foreground-secondary">{personalInfo.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-1 text-sm text-foreground-secondary">
            © {new Date().getFullYear()} {personalInfo.fullName}. Made with
            <Heart className="h-4 w-4 text-red-500 fill-red-500 inline" />
            and Next.js
          </p>
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-foreground-secondary hover:text-accent transition-colors"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
