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
    value: "Hoa Lien, Hoa Vang, Da Nang City",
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
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
          <p className="text-dark-400 mt-6 max-w-2xl mx-auto">
            I&apos;m always open to discussing new opportunities, collaborations, or just having a chat about technology
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-8 text-dark-100">Contact Information</h3>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 glass-card p-4 group hover:border-primary-500/50 transition-all duration-300"
                  whileHover={{ x: 10 }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-dark-500 text-sm">{item.label}</p>
                    <p className="text-dark-200 font-medium group-hover:text-primary-400 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.7 }}
              className="mt-8"
            >
              <a
                href="/Nguyen-Van-Tung-CV.pdf"
                download
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
              >
                <FaDownload />
                Download Full CV
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold mb-6 text-dark-100">Send a Message</h3>

              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-dark-400 text-sm mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-400 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors"
                      placeholder="Your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-400 text-sm mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label className="block text-dark-400 text-sm mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 transition-colors resize-none"
                    placeholder="Your message"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <HiPaperAirplane size={20} />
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
