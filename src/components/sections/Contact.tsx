"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { personalInfo } from "@/lib/data";
import { fadeUpVariants, staggerContainer, staggerItem } from "@/lib/animations";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: "#",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/vijay-kumar-50ab32205",
    color: "hover:text-blue-500",
  },
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/Vijaykumar438",
    color: "hover:text-foreground",
  },
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct mailto link
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formState.subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    )}`;
    window.open(mailtoLink, "_blank");

    setTimeout(() => {
      setIsSubmitting(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact"
          title="Let's Connect"
          subtitle="Have a question or want to work together? Feel free to reach out!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Info cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {contactInfo.map((item) => (
                <motion.a
                  key={item.label}
                  variants={staggerItem}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-card-border hover:border-accent/50 transition-all duration-300 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent group-hover:scale-110 transition-transform">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-secondary uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Social links */}
            <div>
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                Find me on
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-card border border-card-border text-foreground-secondary ${social.color} hover:border-accent/50 transition-all duration-300`}
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Download CV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-gradient-to-br from-gradient-start/10 to-gradient-mid/10 border border-accent/20"
            >
              <h3 className="text-lg font-bold text-foreground mb-2">
                Looking for my resume?
              </h3>
              <p className="text-sm text-foreground-secondary mb-4">
                Download my detailed CV for a complete overview of my experience and skills.
              </p>
              <a href="/resume/Vijay_Resume.pdf" download>
                <Button variant="primary" size="md" icon={<ExternalLink className="h-4 w-4" />}>
                  Download Resume
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    required
                    placeholder=" "
                    className="peer w-full px-4 py-3.5 rounded-xl bg-card border border-card-border text-foreground placeholder-transparent focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3.5 text-sm text-foreground-secondary transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-accent peer-[&:not(:placeholder-shown)]:-top-2.5 peer-[&:not(:placeholder-shown)]:text-xs bg-card px-1 pointer-events-none"
                  >
                    Your Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    required
                    placeholder=" "
                    className="peer w-full px-4 py-3.5 rounded-xl bg-card border border-card-border text-foreground placeholder-transparent focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3.5 text-sm text-foreground-secondary transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-accent peer-[&:not(:placeholder-shown)]:-top-2.5 peer-[&:not(:placeholder-shown)]:text-xs bg-card px-1 pointer-events-none"
                  >
                    Your Email
                  </label>
                </div>
              </div>

              {/* Subject */}
              <div className="relative group">
                <input
                  type="text"
                  id="subject"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  required
                  placeholder=" "
                  className="peer w-full px-4 py-3.5 rounded-xl bg-card border border-card-border text-foreground placeholder-transparent focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 top-3.5 text-sm text-foreground-secondary transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-accent peer-[&:not(:placeholder-shown)]:-top-2.5 peer-[&:not(:placeholder-shown)]:text-xs bg-card px-1 pointer-events-none"
                >
                  Subject
                </label>
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  id="message"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  required
                  rows={5}
                  placeholder=" "
                  className="peer w-full px-4 py-3.5 rounded-xl bg-card border border-card-border text-foreground placeholder-transparent focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-3.5 text-sm text-foreground-secondary transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-accent peer-[&:not(:placeholder-shown)]:-top-2.5 peer-[&:not(:placeholder-shown)]:text-xs bg-card px-1 pointer-events-none"
                >
                  Your Message
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={<Send className="h-5 w-5" />}
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
