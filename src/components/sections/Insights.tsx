"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const articles = [
  { image: "/images/insights/managed-it.jpg", category: "Managed IT", title: "5 Signs Your Small Business Needs Managed IT Services", excerpt: "Is your team spending more time fixing IT issues than growing your business? Here are the clear warning signs that it's time to bring in professional IT management.", date: "May 15, 2026", readTime: "5 min read" },
  { image: "/images/insights/cloud-migration.jpg", category: "Cloud", title: "Cloud Migration for Australian SMBs: A Practical Guide", excerpt: "Moving your business to the cloud doesn't have to be overwhelming. This step-by-step guide breaks down AWS migration for small and medium businesses in Australia.", date: "May 8, 2026", readTime: "7 min read" },
  { image: "/images/insights/nas-backup.jpg", category: "Backup", title: "Why Local NAS Backup Still Matters in 2026", excerpt: "With ransomware attacks up 43% in Australia, the 3-2-1 backup rule is more critical than ever. Here's why a local Synology NAS should be part of your backup strategy.", date: "April 28, 2026", readTime: "4 min read" },
  { image: "/images/insights/ai-automation.jpg", category: "AI & Automation", title: "AI Automation for Small Business: Where to Start", excerpt: "You don't need a data science team to benefit from AI. These practical automation tools can save your SMB 10+ hours per week — starting this month.", date: "April 20, 2026", readTime: "6 min read" },
  { image: "/images/insights/endpoint-security.jpg", category: "Security", title: "Endpoint Security: Protecting Your Remote Workforce", excerpt: "With hybrid work here to stay, securing every laptop and phone is non-negotiable. Learn how modern endpoint management keeps your distributed team safe.", date: "April 12, 2026", readTime: "5 min read" },
  { image: "/images/insights/hardware-upgrade.jpg", category: "Hardware", title: "Hardware Refresh vs Upgrade: Making the Right Call", excerpt: "Before you buy new laptops, consider this: a simple RAM and SSD upgrade can extend your current hardware's life by 3+ years at a fraction of the cost.", date: "April 5, 2026", readTime: "4 min read" },
];

export default function Insights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="insights" ref={ref} className="bg-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 block">Latest Insights</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1A3409] tracking-tight mb-4">Knowledge that<br /><span className="text-[#4A5D3A]">protects your business.</span></h2>
          <p className="text-[#4A5D3A] text-lg max-w-lg">Practical guides, security alerts, and IT strategy for Australian SMBs. Written by our engineers — not marketers.</p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="initial" animate={inView ? "animate" : "initial"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <motion.article key={article.title} variants={staggerItem} whileHover={{ y: -4 }} className="group bg-[#E8E2CE] border border-[#D4CCAE] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#6A9E3A]/40 hover:shadow-md">
              <div className="relative h-48 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E8E2CE] to-transparent opacity-60" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#4A7C2A] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-[#D4CCAE]">{article.category}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-[#1A3409] text-base leading-snug mb-3 group-hover:text-[#4A7C2A] transition-colors">{article.title}</h3>
                <p className="text-[#4A5D3A] text-sm leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-[#D4CCAE]">
                  <span className="text-[#4A5D3A]/50 text-xs">{article.date}</span>
                  <span className="text-[#E8622A] text-xs font-bold tracking-widest uppercase flex items-center gap-1 group-hover:gap-2 transition-all">Read More<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
