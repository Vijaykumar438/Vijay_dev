"use client";

import { motion } from "framer-motion";
import { User, Calendar, MapPin, Award, Gamepad2, Code2, PenLine, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechAvatar } from "@/components/effects/TechAvatar";
import { personalInfo } from "@/lib/data";
import { fadeUpVariants, staggerContainer, staggerItem } from "@/lib/animations";
import { type ReactElement } from "react";

const passionIcons: Record<string, ReactElement> = {
  Gamepad2: <Gamepad2 className="h-5 w-5" />,
  Code2: <Code2 className="h-5 w-5" />,
  Pen: <PenLine className="h-5 w-5" />,
  Badminton: <Trophy className="h-5 w-5" />,
};

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          title="Know Who I Am"
          subtitle="A passionate engineer who bridges the gap between industrial automation and cutting-edge AI"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Avatar & Passions side */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative mx-auto lg:mx-0 flex flex-col items-center gap-8"
          >
            <TechAvatar size="md" />

            {/* Passions */}
            <div className="w-full max-w-[450px]">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4 text-center">
                Beyond the Code
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {personalInfo.passions.map((passion, i) => (
                  <motion.div
                    key={passion.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-card border border-card-border hover:border-accent/50 transition-all group cursor-default"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-light text-accent group-hover:scale-110 transition-transform">
                      {passionIcons[passion.icon]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{passion.label}</p>
                      <p className="text-[11px] text-foreground-secondary leading-tight">{passion.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <div className="space-y-6">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-foreground-secondary text-base sm:text-lg leading-relaxed">
                {personalInfo.bio}
              </p>
            </motion.div>

            {/* Key info cards */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8"
            >
              {[
                { icon: User, label: "Name", value: personalInfo.fullName },
                { icon: Calendar, label: "Experience", value: "5+ Years" },
                { icon: MapPin, label: "Location", value: "Bengaluru, India" },
                { icon: Award, label: "Certification", value: "ISTQB AI Tester" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-card-border hover:border-accent/50 transition-colors group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-light text-accent group-hover:scale-110 transition-transform">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-secondary">{item.label}</p>
                    <p className="text-sm font-semibold text-foreground">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8"
            >
              {personalInfo.stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={staggerItem}
                  className="text-center p-4 rounded-xl bg-card border border-card-border"
                >
                  <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="mt-1 text-xs text-foreground-secondary">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
