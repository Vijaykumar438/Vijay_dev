"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Bot,
  FlaskConical,
  Cpu,
  Droplets,
  Factory,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { type ReactElement } from "react";

const iconMap: Record<string, ReactElement> = {
  Globe: <Globe className="h-6 w-6" />,
  Bot: <Bot className="h-6 w-6" />,
  FlaskConical: <FlaskConical className="h-6 w-6" />,
  Cpu: <Cpu className="h-6 w-6" />,
  Droplets: <Droplets className="h-6 w-6" />,
  Factory: <Factory className="h-6 w-6" />,
};

const statusConfig = {
  completed: {
    label: "Completed",
    className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  },
  planned: {
    label: "Planned",
    className: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
};

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 bg-section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Projects"
          title="What I've Built"
          subtitle="Side projects, professional contributions, and automation solutions I'm proud of"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => {
            const status = statusConfig[project.status];
            return (
              <motion.div
                key={project.title}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col p-6 rounded-2xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl overflow-hidden"
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300`}
                />

                {/* Header */}
                <div className="relative flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${project.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {iconMap[project.icon]}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full border ${status.className}`}
                    >
                      {status.label}
                    </span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-foreground-secondary hover:text-accent hover:bg-accent-light transition-all"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="relative flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Tech stack */}
                <div className="relative flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-card-border">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-background border border-card-border text-foreground-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
