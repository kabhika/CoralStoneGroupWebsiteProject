"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CONTACT } from "@/config/contact";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  const contactDetails = [
    { icon: "📍", text: CONTACT.location },
    { icon: "📞", text: CONTACT.phone },
    { icon: "📧", text: CONTACT.email },
    { icon: "🕐", text: CONTACT.hours },
  ];

  return (
    <section id="contact" ref={ref} className="bg-[#4A7C2A] py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, x: -32 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          <span className="text-[#A89A40] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#A89A40] pl-3 mb-4 block">Contact</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-6">Let&apos;s talk<br />about your IT.</h2>
          <p className="text-[#C4D4A8] text-lg leading-relaxed mb-10">No hard sell. No jargon. A straight conversation about what you need and whether we can help.</p>
          <div className="flex flex-col gap-4">
            {contactDetails.map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-sm text-[#C4D4A8]">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                {item.text}
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/15">
            <p className="text-[#C4D4A8] text-xs">
              Emails to {CONTACT.email} forward to<br />
              <span className="text-white font-medium">{CONTACT.emailForward}</span>
            </p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 32 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }} className="bg-[#2D5016] border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-2 gap-4 mb-4">
            {["First name", "Last name"].map((label) => (
              <div key={label} className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#C4D4A8]">{label}</label>
                <input type="text" placeholder={label === "First name" ? "Jane" : "Smith"} className="bg-[#1A3409]/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#A89A40]/40 transition-colors" />
              </div>
            ))}
          </div>
          {[
            { label: "Your email", type: "email", placeholder: "jane@gmail.com" },
            { label: "Company name", type: "text", placeholder: "Smith & Co Pty Ltd" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-2 mb-4">
              <label className="text-xs font-medium text-[#C4D4A8]">{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} className="bg-[#1A3409]/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#A89A40]/40 transition-colors" />
            </div>
          ))}
          <div className="flex flex-col gap-2 mb-4">
            <label className="text-xs font-medium text-[#C4D4A8]">What do you need help with?</label>
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="bg-[#1A3409]/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#A89A40]/40 transition-colors [&>option]:bg-[#2D5016] [&>option]:text-white"
            >
              <option value="">Select a service...</option>
              <option>Website Design &amp; Development</option>
              <option>SEO / AEO — Rank on Google</option>
              <option>E-Commerce Store Setup</option>
              <option>Modern Workplace / Intune / EUC</option>
              <option>Network &amp; Office Setup</option>
              <option>Cloud Migration (AWS)</option>
              <option>Database Migration</option>
              <option>NAS Backup Setup</option>
              <option>AI / Automation Consulting</option>
              <option>Hardware Upgrades</option>
              <option>Office IT Relocation</option>
              <option>Something else — tell us below</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <label className="text-xs font-medium text-[#C4D4A8]">Tell us more</label>
            <textarea rows={3} placeholder="Number of PCs, current issues, timeline..." className="bg-[#1A3409]/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#A89A40]/40 transition-colors resize-none" />
          </div>
          <motion.button whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(232,98,42,0.25)" }} whileTap={{ scale: 0.97 }} className="w-full bg-[#E8622A] text-white py-4 rounded-xl font-display font-bold text-sm hover:bg-[#FF7040] transition-colors">Send Message →</motion.button>
          <p className="text-[#C4D4A8]/50 text-xs text-center mt-4">Or email us directly at <a href={`mailto:${CONTACT.email}`} className="text-[#A89A40] hover:underline">{CONTACT.email}</a></p>
        </motion.div>
      </div>
    </section>
  );
}
