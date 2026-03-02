"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Cpu, Medal, Cloud, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { type ReactElement } from "react";

const iconMap: Record<string, ReactElement> = {
  Award: <Award className="h-7 w-7" />,
  Trophy: <Trophy className="h-7 w-7" />,
  Cpu: <Cpu className="h-7 w-7" />,
  Medal: <Medal className="h-7 w-7" />,
  Cloud: <Cloud className="h-7 w-7" />,
  GraduationCap: <GraduationCap className="h-7 w-7" />,
};

export function Certifications() {
  return (
    <section id="certifications" className="relative py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Certifications & Awards"
          title="Recognition & Credentials"
          subtitle="Professional certifications and notable achievements throughout my career"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={staggerItem}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="group relative p-6 rounded-2xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl overflow-hidden"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300`}
              />

              {/* Icon */}
              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${cert.color} text-white shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                {iconMap[cert.icon]}
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-base font-bold text-foreground mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm text-foreground-secondary">{cert.issuer}</p>
                {cert.year && (
                  <span className="inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full bg-accent-light text-accent border border-accent/20">
                    {cert.year}
                  </span>
                )}
              </div>

              {/* Corner number */}
              <div className="absolute top-4 right-4 text-4xl font-black text-foreground/[0.03] dark:text-foreground/[0.05] select-none">
                {String(index + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
