"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28 bg-section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Education"
          title="Academic Background"
          subtitle="A strong foundation in Electronics & Instrumentation Engineering"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              variants={staggerItem}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="group relative p-6 sm:p-8 rounded-2xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl text-center overflow-hidden"
            >
              {/* Score badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: index * 0.2,
                }}
                className="relative mx-auto mb-6"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gradient-start to-gradient-mid text-white shadow-lg shadow-accent-glow/20">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{edu.score}</p>
                    <p className="text-[10px] uppercase tracking-wider opacity-80">
                      {edu.scoreLabel}
                    </p>
                  </div>
                </div>
                {/* Pulsing ring */}
                <div className="absolute inset-0 rounded-full border-2 border-accent/30 animate-ping opacity-20" />
              </motion.div>

              {/* Icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-light text-accent mx-auto mb-4">
                <GraduationCap className="h-5 w-5" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-foreground mb-1">{edu.degree}</h3>
              <p className="text-sm text-accent font-medium mb-2">{edu.field}</p>
              <p className="text-sm text-foreground-secondary mb-3">{edu.institution}</p>

              <div className="flex items-center justify-center gap-2 text-xs text-foreground-secondary">
                <Calendar className="h-3.5 w-3.5" />
                <span>{edu.duration}</span>
              </div>

              {/* Background decoration */}
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-gradient-start to-gradient-mid opacity-[0.03] group-hover:opacity-[0.08] transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
