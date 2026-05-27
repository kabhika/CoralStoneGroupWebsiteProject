"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Story() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-[#E8E2CE] py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 inline-block">Our Story</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1A3409] tracking-tight mb-4">From the ground up.</h2>
          <p className="text-[#4A5D3A] text-lg max-w-2xl mx-auto">25+ years of combined experience. Born from seeing how poorly SMBs were served by the IT industry.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { year: "2019", title: "The Beginning", desc: "CoralStone was founded in Sydney by engineers frustrated with seeing small businesses overcharged and underserved by IT providers focused on enterprise clients." },
            { year: "2021", title: "AWS & Cloud Focus", desc: "Expanded into cloud migration and database services, becoming AWS-certified partners. Helped dozens of Australian businesses move from on-prem servers to the cloud." },
            { year: "2025", title: "AI & Automation Era", desc: "Launched AI automation and LLM integration services. Combined traditional IT support with modern AI capabilities — making emerging technology accessible to everyday businesses." },
          ].map((item, i) => (
            <motion.div key={item.year} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.15 }} className="relative">
              <div className="bg-white border border-[#D4CCAE] rounded-2xl p-8 h-full shadow-sm">
                <span className="font-display font-bold text-5xl text-[#D4CCAE]">{item.year}</span>
                <h3 className="font-display font-bold text-xl text-[#1A3409] mt-4 mb-3">{item.title}</h3>
                <p className="text-[#4A5D3A] text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
