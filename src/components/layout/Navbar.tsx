"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { CONTACT } from "@/config/contact";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 50));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#E8E2CE]/95 backdrop-blur-xl border-b border-[#D4CCAE]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-32 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img src="/images/CoralStoneLogo-NoBackground.png?v=3" alt="CoralStone" className="object-contain h-[110px] w-auto" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Web Design", "Insights", "Pricing", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-[#4A5D3A] hover:text-[#2D5016] transition-colors">{item}</a>
          ))}
        </div>
        <motion.a href={CONTACT.calendarUrl} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="bg-[#E8622A] text-white px-6 py-3 rounded-lg font-display font-semibold text-sm hover:bg-[#FF7040] transition-colors">
          Book Free Consult
        </motion.a>
      </nav>
    </motion.header>
  );
}
