"use client";

import { motion } from "framer-motion";
import { Brain, ShieldCheck, Cpu, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data";
import { staggerContainer, badgeVariants, fadeUpVariants } from "@/lib/animations";
import { type ReactElement } from "react";

const iconMap: Record<string, ReactElement> = {
  Brain: <Brain className="h-6 w-6" />,
  Shield: <ShieldCheck className="h-6 w-6" />,
  Cpu: <Cpu className="h-6 w-6" />,
  Wrench: <Wrench className="h-6 w-6" />,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Skills"
          title="My Technical Arsenal"
          subtitle="A diverse skill set spanning AI development, software testing, and industrial automation"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: catIndex * 0.15 }}
              className="group relative p-6 sm:p-8 rounded-2xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent-glow/5"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}
                >
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
              </div>

              {/* Skills grid */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2.5"
              >
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    variants={badgeVariants}
                    whileHover={{
                      scale: 1.08,
                      y: -2,
                      transition: { duration: 0.2 },
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-background border border-card-border text-foreground-secondary hover:text-accent hover:border-accent/50 hover:bg-accent-light transition-all duration-200 cursor-default"
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </motion.div>

              {/* Hover gradient overlay */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 pointer-events-none`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
