"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const advantages = [
  { title: "SMB Specialists", content: "We don't chase enterprise contracts. Every process, tool, and pricing tier is designed for small and medium businesses with 5–100 staff." },
  { title: "Local Engineers, Real Support", content: "No offshore call centres. No ticketing black holes. When you call CoralStone, you speak to a senior engineer based in Sydney who knows your environment." },
  { title: "No Lock-In Contracts", content: "We earn your business every month. Our managed plans run month-to-month because we believe great service is the only retention tool that matters." },
  { title: "End-to-End Coverage", content: "From the WiFi router to the cloud database, one team handles every layer. No more vendor blame games." },
  { title: "AI-Ready Infrastructure", content: "We don't just fix what's broken — we prepare you for what's next. Our modern workplace setups are built to support AI integrations as your business evolves." },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="about" ref={ref} className="bg-[#3D6B22] py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <span className="text-[#A89A40] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#A89A40] pl-3 mb-4 block">Why CoralStone</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-6">Built for Australian<br /><span className="text-[#C4D4A8]">small business.</span></h2>
            <p className="text-[#C4D4A8] text-lg leading-relaxed max-w-md">Enterprise-grade IT without the enterprise overhead. We understand the reality of running a smaller operation.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }} className="flex flex-col">
            {advantages.map((adv, i) => (
              <div key={adv.title} className="border-b border-white/15">
                <button onClick={() => setOpenIndex(openIndex === i ? -1 : i)} className="w-full flex items-center justify-between py-5 text-left group">
                  <span className={`font-display font-semibold text-base transition-colors ${openIndex === i ? "text-[#A89A40]" : "text-white group-hover:text-[#A89A40]"}`}>{adv.title}</span>
                  <motion.span animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-[#C4D4A8] text-sm"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <p className="text-[#C4D4A8] text-sm leading-relaxed pb-5 pr-8">{adv.content}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
