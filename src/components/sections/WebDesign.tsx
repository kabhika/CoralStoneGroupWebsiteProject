"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const webServices = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    title: "Custom Website Design",
    desc: "Fully custom-designed websites built from scratch. No generic templates. Tailored to your brand, your customers, and your business goals.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <path d="M11 8v6" />
        <path d="M8 11h6" />
      </svg>
    ),
    title: "SEO & Google Ranking",
    desc: "Keyword research, competitor analysis, meta tags, content optimization, and Google Search Console setup. Get found when customers search.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
        <path d="M12 2a10 10 0 0 1 10 10" />
        <path d="M21.54 15H17.4" />
        <path d="M15.75 9.5l2.9-2.9" />
      </svg>
    ),
    title: "AEO — AI Search Ready",
    desc: "Answer Engine Optimization for Google AI Overviews. Structured content that Google's AI picks up and surfaces to searchers. The future of search.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    title: "E-Commerce Websites",
    desc: "Full online stores with product catalogues, shopping carts, payment gateways (Stripe, PayPal), inventory management, and POS integration.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    title: "Fully Responsive",
    desc: "Every website works perfectly on mobile, tablet, laptop, and desktop. Google ranks mobile-friendly sites higher — we build with that in mind.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Easy Content Management",
    desc: "Drag-and-drop CMS that lets you update your own website — add products, change text, upload images — without touching any code.",
  },
];

const webPackages = [
  {
    name: "Starter Website",
    desc: "For small businesses and trades needing a professional online presence.",
    price: "$1,499",
    note: "+ GST · One-time · No hidden fees",
    features: [
      "Up to 5 pages (Home, About, Services, Gallery, Contact)",
      "Fully responsive design",
      "Professional content writing",
      "Basic SEO setup & Google submission",
      "Domain setup assistance",
      "1 year hosting included",
      "Social media integration",
      "Contact form with email notifications",
      "2 rounds of revisions",
      "Post-launch support (30 days)",
    ],
    cta: "Get a Quote",
    planKey: "web-starter",
    featured: false,
  },
  {
    name: "Business + SEO",
    desc: "For growth-focused businesses that want to rank on Google and generate leads.",
    price: "$2,499",
    note: "+ GST · One-time · SEO ongoing $300/mo",
    features: [
      "Everything in Starter",
      "Up to 15 pages",
      "Advanced SEO & AEO setup",
      "Google Analytics & Search Console",
      "Competitor keyword analysis",
      "Monthly SEO reporting",
      "Blog setup for content marketing",
      "Speed optimization",
      "3 rounds of revisions",
      "Post-launch support (60 days)",
    ],
    cta: "Get a Quote",
    planKey: "web-business",
    featured: true,
  },
  {
    name: "E-Commerce Store",
    desc: "For businesses selling products online. Full store with payments and inventory.",
    price: "$3,999",
    note: "+ GST · One-time · No hidden fees",
    features: [
      "Everything in Business + SEO",
      "Up to 50 products (expandable)",
      "Payment gateway (Stripe, PayPal)",
      "Shopping cart & checkout",
      "Inventory management",
      "Customer accounts & order history",
      "Shipping & pickup options",
      "Product search & filters",
      "Unlimited revisions",
      "Post-launch support (90 days)",
    ],
    cta: "Get a Quote",
    planKey: "web-ecommerce",
    featured: false,
  },
];

export default function WebDesign() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const pricingRef = useRef(null);
  const pricingInView = useInView(pricingRef, { once: true, margin: "-80px" });

  return (
    <section id="webdesign" ref={ref} className="bg-[#0D1F14] py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#A89A40] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#A89A40] pl-3 mb-4 inline-block">
            Websites & Search
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-4">
            We build websites that<br />
            <span className="text-[#A89A40]">rank on Google.</span>
          </h2>
          <p className="text-[#7A9E7E] text-lg max-w-2xl mx-auto">
            Custom website design + SEO + AEO (AI search optimization). Everything your business needs to be found online — built by engineers who understand how Google works.
          </p>
        </motion.div>

        {/* What Customers Search For */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#11291A] border border-[#1A3D26] rounded-2xl p-8 mb-16"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#E8622A]/10 border border-[#E8622A]/20 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8622A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-2">How your customers find you</h3>
              <p className="text-[#7A9E7E] text-sm leading-relaxed mb-3">
                Most people don't search for business names — they search for what they need. "IT support near me", "managed IT services Sydney", "cloud migration for small business". If your website isn't optimized for these searches, you're invisible.
              </p>
              <p className="text-[#A89A40] text-sm font-medium">
                We build websites that show up when your customers are looking. Custom design + professional content + SEO that actually works.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={inView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {webServices.map((s) => (
            <motion.div
              key={s.title}
              variants={staggerItem}
              whileHover={{ y: -4, borderColor: "rgba(168,154,64,0.3)" }}
              className="bg-[#11291A] border border-[#1A3D26] rounded-2xl p-7 transition-all duration-300"
            >
              <div className="text-[#A89A40] mb-4">{s.icon}</div>
              <h3 className="font-display font-semibold text-white text-base mb-2">{s.title}</h3>
              <p className="text-[#7A9E7E] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Pricing */}
        <motion.div
          ref={pricingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={pricingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#A89A40] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#A89A40] pl-3 mb-4 inline-block">
            Packages
          </span>
          <h3 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight mb-3">
            Transparent pricing. No surprises.
          </h3>
          <p className="text-[#7A9E7E] text-base max-w-lg mx-auto">
            One-time investment. No hidden charges. Pay a small deposit to start, balance only when you're fully satisfied.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={pricingInView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
        >
          {webPackages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-8 flex flex-col gap-5 transition-all duration-300 ${
                pkg.featured
                  ? "bg-[#E8622A] text-white"
                  : "bg-[#11291A] border border-[#1A3D26] text-white"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#A89A40] text-[#1A3409] text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-sm">
                  Most Popular
                </div>
              )}
              <div>
                <h4 className="font-display font-bold text-xl mb-2">{pkg.name}</h4>
                <p className={`text-sm leading-relaxed ${pkg.featured ? "text-white/80" : "text-[#7A9E7E]"}`}>{pkg.desc}</p>
              </div>
              <div className={`border-t pt-5 ${pkg.featured ? "border-white/20" : "border-[#1A3D26]"}`}>
                <span className={`text-xs block mb-1 ${pkg.featured ? "text-white/70" : "text-[#7A9E7E]"}`}>Starting from</span>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-black text-4xl">{pkg.price}</span>
                </div>
                <span className={`text-xs mt-1 block ${pkg.featured ? "text-white/60" : "text-[#7A9E7E]/60"}`}>{pkg.note}</span>
              </div>
              <ul className="flex flex-col gap-2.5 flex-grow">
                {pkg.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${pkg.featured ? "text-white/90" : "text-[#7A9E7E]"}`}>
                    <span className={`font-bold mt-0.5 flex-shrink-0 ${pkg.featured ? "text-[#A89A40]" : "text-[#A89A40]"}`}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`mt-auto block text-center py-3.5 rounded-xl font-display font-bold text-sm transition-all ${
                  pkg.featured
                    ? "bg-white text-[#E8622A] hover:bg-white/90"
                    : "border border-[#1A3D26] text-white hover:border-[#A89A40] hover:text-[#A89A40]"
                }`}
              >
                {pkg.cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Deposit Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={pricingInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 bg-[#11291A] border border-[#A89A40]/20 rounded-2xl p-6 flex items-center gap-4"
        >
          <div className="w-10 h-10 rounded-full bg-[#A89A40]/10 border border-[#A89A40]/20 flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A89A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <p className="text-white text-sm font-medium">Risk-free deposit structure</p>
            <p className="text-[#7A9E7E] text-xs">
              Start with just a <span className="text-[#A89A40] font-semibold">$400 deposit</span>. The balance is only payable once your website is complete and you're fully satisfied. No payment required upfront in full.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
