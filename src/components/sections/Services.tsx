"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const services = [
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /></svg>), title: "Modern Workplace & EUC", desc: "Intune, endpoint management, golden image creation. Legacy hardware performing like new.", tag: "Endpoint" },
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>), title: "Network & Connectivity", desc: "SMB office networks, internet setup, structured cabling, and full IT office relocation.", tag: "Infrastructure" },
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>), title: "Cloud & Database", desc: "AWS cloud migrations and on-prem database moves. 20+ years combined cloud expertise.", tag: "Cloud" },
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>), title: "NAS Backup & Protection", desc: "Local Synology NAS, daily incremental backups, air-gapped from cloud. Your data safe no matter what.", tag: "Backup" },
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" /><path d="M9.5 8.5c.5-1 1.5-1.5 2.5-1.5s2 .5 2.5 1.5" /><path d="M9 11h.01" /><path d="M15 11h.01" /></svg>), title: "AI & Automation", desc: "LLM integrations, RAG pipelines, workflow automation. Real AI for real business problems.", tag: "AI" },
  { icon: (<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>), title: "Hardware Upgrades", desc: "RAM and SSD upgrades that make aging machines fast again. We assess, source, and fit.", tag: "Hardware" },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="bg-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 block">What we do</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1A3409] tracking-tight mb-4">Full-stack IT.<br /><span className="text-[#4A5D3A]">Without the enterprise bill.</span></h2>
          <p className="text-[#4A5D3A] text-lg max-w-lg">One team. Every layer of your technology.</p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="initial" animate={inView ? "animate" : "initial"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <motion.a key={s.title} href="#contact" variants={staggerItem} whileHover={{ y: -4, borderColor: "rgba(106,158,58,0.4)" }} className="bg-[#E8E2CE] border border-[#D4CCAE] rounded-2xl p-7 cursor-pointer transition-all duration-300 group block">
              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#6A9E3A]/70 mb-3 block">{s.tag}</span>
              <div className="mb-4 w-11 h-11 flex items-center justify-center bg-[#6A9E3A]/8 border border-[#6A9E3A]/15 rounded-xl">{s.icon}</div>
              <h3 className="font-display font-semibold text-[#1A3409] text-base mb-2">{s.title}</h3>
              <p className="text-[#4A5D3A] text-sm leading-relaxed mb-4">{s.desc}</p>
              <span className="inline-flex items-center gap-2 text-[#4A7C2A] text-xs font-bold tracking-widest uppercase group-hover:gap-3 transition-all">Learn More<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
