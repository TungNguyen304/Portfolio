"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook } from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "nguyenvantung2001dn@gmail.com",
    href: "mailto:nguyenvantung2001dn@gmail.com",
    color: "from-primary-500 to-cyan-500",
  },
  {
    icon: FaPhone,
    label: "Phone",
    value: "0789230251",
    href: "tel:0789230251",
    color: "from-accent-emerald to-green-500",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Da Nang City, Vietnam",
    href: "#",
    color: "from-accent-purple to-pink-500",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    value: "tung.nguyen.451370",
    href: "https://web.facebook.com/tung.nguyen.451370/",
    color: "from-blue-500 to-blue-600",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/10 via-transparent to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
          <p className="text-dark-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            I&apos;m always open to discussing new opportunities, collaborations, or just having a chat about technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-5 text-dark-100">Contact Information</h3>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 glass-card p-3 group hover:border-primary-500/50 transition-all duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="text-white text-sm" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-dark-500 text-xs">{item.label}</p>
                    <p className="text-dark-200 text-sm font-medium group-hover:text-primary-400 transition-colors truncate">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-4"
          >
            <div>
              <label className="text-sm font-medium text-dark-200 mb-2 block">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full glass-card px-4 py-3 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-dark-200 mb-2 block">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full glass-card px-4 py-3 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-dark-200 mb-2 block">Phone (optional)</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full glass-card px-4 py-3 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500"
                placeholder="Your phone"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-dark-200 mb-2 block">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full glass-card px-4 py-3 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500 min-h-32 resize-none"
                placeholder="Your message..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <HiPaperAirplane size={16} />
              {loading ? "Sending..." : "Send Message"}
            </button>
            {submitted && (
              <div className="bg-accent-emerald/20 border border-accent-emerald text-accent-emerald px-4 py-3 rounded-lg text-sm text-center">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
