"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const plans = [
  { tier: "Break-Fix", name: "Ad-hoc Support", desc: "For businesses that need help now and then.", price: "$120", unit: "/hr", note: "2hr minimum · No retainer", features: ["On-site or remote", "Hardware upgrades (RAM, SSD)", "Network troubleshooting", "PC setup & config"], cta: "Get a Quote", planKey: "breakfix", featured: false },
  { tier: "Managed", name: "Monthly Retainer", desc: "Proactive IT management, backups, endpoint — flat rate.", price: "$890", unit: "/mo", note: "Per location · NAS setup month 1", features: ["Endpoint management (Intune)", "NAS backup & monitoring", "Security patching", "Priority response", "Monthly health report"], cta: "Book Free Consult", planKey: "managed", featured: true },
  { tier: "Project", name: "Cloud & AI Projects", desc: "Fixed-scope cloud, database, and AI engagements.", price: "$2,400", unit: "", note: "Fixed price · Scope upfront", features: ["AWS cloud migration", "Database migration", "AI / LLM integration", "Office IT relocation"], cta: "Discuss Project", planKey: "project", featured: false },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="bg-[#E8E2CE] py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 inline-block">Pricing</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1A3409] tracking-tight mb-4">Transparent. No surprises.</h2>
          <p className="text-[#4A5D3A] text-lg max-w-md mx-auto">Fixed-scope quotes before work begins. Always.</p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="initial" animate={inView ? "animate" : "initial"} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={staggerItem} whileHover={{ y: -4 }} className={`relative rounded-2xl p-8 flex flex-col gap-5 transition-all duration-300 ${plan.featured ? "bg-[#4A7C2A] text-white" : "bg-white border border-[#D4CCAE] text-[#1A3409]"}`}>
              {plan.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#A89A40] text-[#1A3409] text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-sm">Most Popular</div>}
              <div>
                <span className={`text-[10px] font-semibold tracking-widest uppercase mb-2 block ${plan.featured ? "text-[#C4D4A8]" : "text-[#6A9E3A]"}`}>{plan.tier}</span>
                <h3 className="font-display font-bold text-xl mb-2">{plan.name}</h3>
                <p className={`text-sm leading-relaxed ${plan.featured ? "text-[#C4D4A8]" : "text-[#4A5D3A]"}`}>{plan.desc}</p>
              </div>
              <div className={`border-t pt-5 ${plan.featured ? "border-white/20" : "border-[#D4CCAE]"}`}>
                <span className={`text-xs block mb-1 ${plan.featured ? "text-[#C4D4A8]" : "text-[#4A5D3A]"}`}>Starting from</span>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-black text-4xl">{plan.price}</span>
                  <span className={`text-sm ${plan.featured ? "text-[#C4D4A8]" : "text-[#4A5D3A]"}`}>{plan.unit}</span>
                </div>
                <span className={`text-xs mt-1 block ${plan.featured ? "text-[#C4D4A8]/60" : "text-[#4A5D3A]/60"}`}>{plan.note}</span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${plan.featured ? "text-white/90" : "text-[#4A5D3A]"}`}>
                    <span className={`font-bold mt-0.5 flex-shrink-0 ${plan.featured ? "text-[#A89A40]" : "text-[#4A7C2A]"}`}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <motion.a href="#contact" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className={`mt-auto block text-center py-3.5 rounded-xl font-display font-bold text-sm transition-all ${plan.featured ? "bg-[#A89A40] text-[#1A3409] hover:bg-[#B8AA50] shadow-sm" : "border border-[#D4CCAE] text-[#1A3409] hover:border-[#6A9E3A] hover:text-[#4A7C2A]"}`}>{plan.cta}</motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
