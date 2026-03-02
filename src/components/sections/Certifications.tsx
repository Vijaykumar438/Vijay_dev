"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Award,
  Trophy,
  Cpu,
  Medal,
  Cloud,
  GraduationCap,
  Brain,
  ShieldCheck,
  Settings,
  BarChart3,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificationCategories } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { type ReactElement } from "react";

const iconMap: Record<string, ReactElement> = {
  Award: <Award className="h-5 w-5" />,
  Trophy: <Trophy className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  Medal: <Medal className="h-5 w-5" />,
  Cloud: <Cloud className="h-5 w-5" />,
  GraduationCap: <GraduationCap className="h-5 w-5" />,
  Brain: <Brain className="h-5 w-5" />,
  Shield: <ShieldCheck className="h-5 w-5" />,
  Settings: <Settings className="h-5 w-5" />,
  BarChart3: <BarChart3 className="h-5 w-5" />,
};

const categoryIconMap: Record<string, ReactElement> = {
  Trophy: <Trophy className="h-6 w-6" />,
  Brain: <Brain className="h-6 w-6" />,
  Shield: <ShieldCheck className="h-6 w-6" />,
  Cloud: <Cloud className="h-6 w-6" />,
  BarChart3: <BarChart3 className="h-6 w-6" />,
  Cpu: <Cpu className="h-6 w-6" />,
  Settings: <Settings className="h-6 w-6" />,
  GraduationCap: <GraduationCap className="h-6 w-6" />,
};

export function Certifications() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    "Awards & Honors"
  );

  const totalCerts = certificationCategories.reduce(
    (acc, cat) => acc + cat.certs.length,
    0
  );

  return (
    <section id="certifications" className="relative py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Certifications & Awards"
          title="Recognition & Credentials"
          subtitle={`${totalCerts}+ professional certifications across AI, Cloud, Testing, and Industrial Automation`}
        />

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-12"
        >
          {certificationCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() =>
                setExpandedCategory(
                  expandedCategory === cat.category ? null : cat.category
                )
              }
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 cursor-pointer",
                expandedCategory === cat.category
                  ? "border-accent bg-accent-light text-accent shadow-md"
                  : "border-card-border bg-card text-foreground-secondary hover:border-accent/50 hover:text-foreground"
              )}
            >
              {categoryIconMap[cat.icon]}
              <span className="hidden sm:inline">{cat.category}</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                {cat.certs.length}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Certification Categories */}
        <div className="space-y-4">
          {certificationCategories.map((cat, catIndex) => {
            const isExpanded = expandedCategory === cat.category;

            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.05 }}
                className="rounded-2xl border border-card-border bg-card overflow-hidden"
              >
                {/* Category header */}
                <button
                  onClick={() =>
                    setExpandedCategory(isExpanded ? null : cat.category)
                  }
                  className="flex w-full items-center justify-between p-5 sm:p-6 cursor-pointer hover:bg-accent-light/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white shadow-md`}
                    >
                      {categoryIconMap[cat.icon]}
                    </div>
                    <div className="text-left">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">
                        {cat.category}
                      </h3>
                      <p className="text-xs text-foreground-secondary">
                        {cat.certs.length} certification{cat.certs.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-foreground-secondary"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>

                {/* Expanded certs */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4 sm:p-6 pt-0 sm:pt-0"
                      >
                        {cat.certs.map((cert) => (
                          <motion.div
                            key={cert.title}
                            variants={staggerItem}
                            whileHover={{ y: -3, scale: 1.01 }}
                            className="group flex items-start gap-3 p-4 rounded-xl bg-background border border-card-border hover:border-accent/40 transition-all duration-200"
                          >
                            <div
                              className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${cert.color} text-white shadow-sm group-hover:scale-110 transition-transform`}
                            >
                              {iconMap[cert.icon] || (
                                <BadgeCheck className="h-5 w-5" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground leading-snug">
                                {cert.title}
                              </p>
                              <p className="text-xs text-foreground-secondary mt-0.5">
                                {cert.issuer}
                              </p>
                              <div className="flex items-center gap-2 mt-1.5">
                                {cert.year && (
                                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent-light text-accent border border-accent/20">
                                    {cert.year}
                                  </span>
                                )}
                                {cert.credentialId && (
                                  <span className="text-[10px] text-foreground-secondary font-mono truncate">
                                    ID: {cert.credentialId}
                                  </span>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
