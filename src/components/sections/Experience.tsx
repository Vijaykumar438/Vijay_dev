"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Trophy,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/data";
import { timelineLeftVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="experience" className="relative py-20 md:py-28 bg-section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Experience"
          title="Professional Journey"
          subtitle="From hands-on industrial automation to AI-powered software engineering"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gradient-start via-gradient-mid to-gradient-end md:-translate-x-0.5" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  variants={timelineLeftVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.15 }}
                  className={cn(
                    "relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8",
                    "pl-12 md:pl-0"
                  )}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 top-8 w-3 h-3 -translate-x-1.5 md:-translate-x-1.5 rounded-full bg-accent border-4 border-background shadow-lg shadow-accent-glow z-10" />

                  {/* Content card - alternating sides on desktop */}
                  <div
                    className={cn(
                      "col-span-1",
                      isEven ? "md:col-start-1 md:pr-12" : "md:col-start-2 md:pl-12"
                    )}
                  >
                    <motion.div
                      className="relative p-6 rounded-2xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl group cursor-pointer"
                      onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                      whileHover={{ y: -2 }}
                    >
                      {/* Company & Role */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Building2 className="h-4 w-4 text-accent flex-shrink-0" />
                            <span className="text-sm font-medium text-accent">
                              {exp.company}
                            </span>
                            {exp.website && (
                              <a
                                href={exp.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-foreground-secondary hover:text-accent transition-colors"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex-shrink-0 text-foreground-secondary"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </motion.div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-foreground-secondary">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-sm text-foreground-secondary leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Expanded content */}
                      <motion.div
                        initial={false}
                        animate={{
                          height: isExpanded ? "auto" : 0,
                          opacity: isExpanded ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 space-y-4">
                          {/* Responsibilities */}
                          <div>
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                              <Zap className="h-4 w-4 text-accent" />
                              Key Responsibilities
                            </h4>
                            <ul className="space-y-1.5">
                              {exp.responsibilities.map((r, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm text-foreground-secondary"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Highlights */}
                          <div>
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                              <Trophy className="h-4 w-4 text-amber-500" />
                              Highlights & Achievements
                            </h4>
                            <ul className="space-y-1.5">
                              {exp.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm text-foreground-secondary"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tech stack */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 text-xs font-medium rounded-md bg-accent-light text-accent border border-accent/20"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Empty column for alternating layout */}
                  <div
                    className={cn(
                      "hidden md:flex items-center",
                      isEven ? "md:col-start-2 md:pl-12" : "md:col-start-1 md:pr-12 md:row-start-1 md:justify-end"
                    )}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="px-4 py-2 rounded-full bg-card border border-card-border text-sm font-medium text-foreground-secondary"
                    >
                      {exp.duration}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
