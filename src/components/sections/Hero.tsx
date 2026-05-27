"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { CONTACT } from "@/config/contact";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#E8E2CE] flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6A9E3A]/[0.06] rounded-full blur-[120px]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={staggerContainer} initial="initial" animate="animate">
            <motion.div variants={staggerItem} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-[#6A9E3A]/8 border border-[#6A9E3A]/15 text-[#4A7C2A] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6A9E3A] animate-pulse" />
                {CONTACT.location} &middot; IT & AI Services
              </span>
            </motion.div>
            <motion.h1 variants={staggerItem} className="font-display font-bold text-[#1A3409] leading-[1.05] tracking-tight mb-6" style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
              Technology<br />that works.<br /><span className="text-[#E8622A]">People who care.</span>
            </motion.h1>
            <motion.p variants={staggerItem} className="text-[#4A5D3A] text-lg leading-relaxed mb-10 max-w-lg">
              Coralstone partners with Australian SMBs — managed IT, cloud migration, AI automation, and local backup. No lock-in. Senior engineers who actually pick up the phone.
            </motion.p>
            <motion.div variants={staggerItem} className="flex gap-4 flex-wrap">
              <motion.a
                href={CONTACT.calendarUrl}
                whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(232,98,42,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#E8622A] text-white px-8 py-4 rounded-lg font-display font-semibold text-base hover:bg-[#FF7040] transition-colors"
              >
                Book Free Consultation
              </motion.a>
              <motion.a href="#services" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="border border-[#D4CCAE] text-[#4A5D3A] px-8 py-4 rounded-lg font-display font-semibold text-base hover:text-[#2D5016] hover:border-[#6A9E3A] transition-colors">
                Our Services &rarr;
              </motion.a>
            </motion.div>
            <motion.div variants={staggerItem} className="mt-14 pt-8 border-t border-[#D4CCAE] flex items-center gap-10 flex-wrap">
              {[
                { val: "25+", label: "Years Experience" },
                { val: "AWS", label: "Certified" },
                { val: "100%", label: "SMB Focused" },
              ].map((s, i) => (
                <div key={s.val} className="flex items-center gap-10">
                  {i > 0 && <div className="w-px h-10 bg-[#D4CCAE]" />}
                  <div>
                    <strong className="block font-display text-3xl font-bold text-[#2D5016]">{s.val}</strong>
                    <span className="text-xs text-[#6A9E3A] uppercase tracking-widest">{s.label}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:flex items-center justify-center relative">
            <div className="absolute w-80 h-80 bg-[#6A9E3A]/[0.06] rounded-full blur-3xl" />
            <img src="/images/CoralStoneLogo-NoBackground.png?v=3" alt="CoralStone Services Group" className="relative z-10 object-contain w-full max-w-[480px] drop-shadow-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
