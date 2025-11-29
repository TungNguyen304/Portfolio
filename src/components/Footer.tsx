"use client";

import { motion } from "framer-motion";
import { FaHeart, FaFacebook, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-dark-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center md:text-left"
          >
            <h3 className="text-xl font-bold text-gradient mb-1">NVT</h3>
            <p className="text-dark-500 text-sm">FullStack Developer</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex gap-3"
          >
            {[
              { icon: FaEnvelope, href: "mailto:nguyenvantung2001dn@gmail.com" },
              { icon: FaPhone, href: "tel:0789230251" },
              { icon: FaFacebook, href: "https://web.facebook.com/tung.nguyen.451370/" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-9 h-9 glass-card flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <social.icon size={15} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <p className="text-dark-500 text-sm flex items-center justify-center md:justify-end gap-1">
              Made with <FaHeart className="text-red-500 text-xs" /> by Nguyen Van Tung
            </p>
            <p className="text-dark-600 text-xs mt-0.5">
              &copy; {currentYear} All rights reserved
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
