"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/cta-bg.jpg')" }} />
      <div className="absolute inset-0 bg-[#091C12]/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#091C12]/85 via-transparent to-[#091C12]/85" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight mb-6">IT Management for a Better,<br />More Secure Business</h2>
        <p className="text-[#7A9E7E] text-lg leading-relaxed mb-10 max-w-xl mx-auto">A secure and well-managed IT infrastructure is critical to your success. We have the expertise to help you achieve your goals.</p>
        <motion.a href="#contact" whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(232,98,42,0.3)" }} whileTap={{ scale: 0.97 }} className="inline-block bg-[#E8622A] text-white px-10 py-4 rounded-lg font-display font-semibold text-base hover:bg-[#FF7040] transition-colors">Get Started</motion.a>
      </motion.div>
    </section>
  );
}
