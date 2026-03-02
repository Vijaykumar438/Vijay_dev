"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, ArrowDown, MapPin, Briefcase, Gamepad2, Code2 } from "lucide-react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { GradientBlobs } from "@/components/effects/GradientBlobs";
import { TechAvatar } from "@/components/effects/TechAvatar";
import { personalInfo } from "@/lib/data";
import { heroContainer, heroItem } from "@/lib/animations";

const ParticlesBackground = dynamic(
  () =>
    import("@/components/effects/ParticlesBackground").then(
      (mod) => mod.ParticlesBackground
    ),
  { ssr: false }
);

export function Hero() {
  const handleScrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background effects */}
      <GradientBlobs />
      <ParticlesBackground />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        >
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div variants={heroItem} className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent-light text-accent text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              variants={heroItem}
              className="mt-4 h-12 sm:h-14 flex items-center justify-center lg:justify-start"
            >
              <span className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground-secondary">
                <TypeAnimation
                  sequence={personalInfo.titles.flatMap((title) => [title, 2000])}
                  wrapper="span"
                  speed={40}
                  repeat={Infinity}
                  className="gradient-text"
                />
              </span>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="mt-6 max-w-xl text-foreground-secondary text-base sm:text-lg leading-relaxed mx-auto lg:mx-0"
            >
              Building intelligent software solutions at{" "}
              <span className="text-accent font-semibold">Siemens</span> — bridging
              AI, C++ development, and industrial automation to drive innovation.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-4 flex flex-wrap items-center gap-4 justify-center lg:justify-start text-sm text-foreground-secondary"
            >
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-accent" />
                5+ Years Experience
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                Bengaluru, India
              </span>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start"
            >
              <a href="/resume/Vijay_Resume.pdf" download>
                <Button variant="primary" size="lg" icon={<Download className="h-5 w-5" />}>
                  Download CV
                </Button>
              </a>
              <Button variant="secondary" size="lg" onClick={handleScrollToContact}>
                Get in Touch
              </Button>
            </motion.div>
          </div>

          {/* Tech Avatar */}
          <motion.div
            variants={heroItem}
            className="relative flex-shrink-0"
          >
            <TechAvatar size="lg" />
            {/* Decorative floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 h-16 w-16 rounded-2xl bg-gradient-to-br from-gradient-start to-gradient-mid flex items-center justify-center text-white shadow-lg z-20"
              animate={{ y: [-5, 5, -5], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Code2 className="h-7 w-7" />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-6 px-4 py-2 rounded-xl bg-card border border-border shadow-lg z-20"
              animate={{ y: [5, -5, 5] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <Gamepad2 className="h-4 w-4 text-accent" /> Gamer & Builder
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <button
          onClick={handleScrollToAbout}
          className="flex flex-col items-center gap-2 text-foreground-secondary hover:text-accent transition-colors cursor-pointer"
          aria-label="Scroll to about"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll Down</span>
          <ArrowDown className="h-5 w-5" />
        </button>
      </motion.div>
    </section>
  );
}
