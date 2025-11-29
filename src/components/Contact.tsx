"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaDownload } from "react-icons/fa";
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

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.6 }}
              className="mt-6"
            >
              <a
                href="/Nguyen-Van-Tung-CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-xl font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 text-sm"
              >
                <FaDownload size={14} />
                Download Full CV
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-5 text-dark-100">Send a Message</h3>

              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-dark-400 text-xs mb-1.5">Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-400 text-xs mb-1.5">Email</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors text-sm"
                      placeholder="Your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-400 text-xs mb-1.5">Subject</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors text-sm"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label className="block text-dark-400 text-xs mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors resize-none text-sm"
                    placeholder="Your message"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <HiPaperAirplane size={16} />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
