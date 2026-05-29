"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

type Category = "all" | "case-studies" | "security" | "blog" | "videos";

/* ─────────────── CASE STUDIES ─────────────── */
const caseStudies = [
  {
    image: "/images/insights/case-study-lawfirm.jpg",
    industry: "Legal",
    title: "How We Saved a Sydney Law Firm $40K with a Cloud Migration",
    problem: "A 12-person law firm in Parramatta was paying $6,800/year for an aging on-premise server that crashed twice in six months. Their client files were at risk, and lawyers couldn't access documents from court.",
    solution: "Migrated their entire practice to Microsoft 365 + SharePoint with Azure AD. Implemented automated backups, MFA for all staff, and mobile access to case files.",
    result: "$40K saved over 3 years. Zero downtime since migration. Lawyers now access files from any device, anywhere.",
    date: "April 20, 2025",
  },
  {
    image: "/images/insights/case-study-construction.jpg",
    industry: "Construction",
    title: "From Chaos to Control: IT Overhaul for a 25-Person Builder",
    problem: "A growing construction company had no central IT system. Each site ran different Wi-Fi, files were shared via personal emails, and a ransomware attack encrypted their project quotes.",
    solution: "Deployed unified network across 3 sites with site-to-site VPN. Set up Microsoft Intune for device management, and a Synology NAS backup system with 3-2-1 strategy.",
    result: "100% recovery from ransomware in 2 hours. Centralised file management. Standardised security across all sites.",
    date: "May 5, 2026",
  },
  {
    image: "/images/insights/case-study-medical.jpg",
    industry: "Healthcare",
    title: "Ransomware Recovery: How We Got a Medical Practice Back Online in 4 Hours",
    problem: "A 5-doctor medical clinic in Western Sydney woke up to encrypted patient records and a $85,000 ransom demand. Their backup hadn't run in 3 weeks.",
    solution: "Used our disaster recovery protocol: isolated the network, rebuilt from the last clean backup, restored patient data from our offsite NAS backup, and patched the vulnerability within 4 hours.",
    result: "Zero patient data lost. Practice operational by lunch. No ransom paid. New automated backup system now in place.",
    date: "September 15, 2024",
  },
];

/* ─────────────── SECURITY ALERTS ─────────────── */
const securityAlerts = [
  {
    severity: "critical" as const,
    title: "Critical: New Ransomware 'LockBit-NG' Targeting Australian SMBs",
    summary: "A new LockBit variant is specifically targeting businesses with under 50 employees. It exploits unpatched Microsoft Exchange servers and spreads via RDP within 15 minutes of infection.",
    action: "Patch Exchange immediately. Disable RDP if not needed. Verify your backups are working.",
    date: "May 22, 2026",
  },
  {
    severity: "high" as const,
    title: "High: Microsoft Patch Tuesday — 3 Urgent Updates for Your Business",
    summary: "Microsoft released patches for 67 vulnerabilities this month, including 3 zero-days actively exploited in the wild. Two affect Windows SMB protocol used by most small businesses.",
    action: "Install Windows updates KB5055528, KB5055523, and KB5053644 before Friday.",
    date: "May 14, 2026",
  },
  {
    severity: "medium" as const,
    title: "Medium: New Phishing Campaign Impersonating Australian Tax Office",
    summary: "Scammers are sending SMS and emails claiming to be from the ATO, threatening legal action for 'unpaid GST'. Links lead to realistic fake ATO portals that steal credentials.",
    action: "Warn your staff. The ATO never sends payment links via SMS. Report to scamwatch.gov.au.",
    date: "May 8, 2026",
  },
];

/* ─────────────── BLOG ARTICLES ─────────────── */
const articles = [
  { image: "/images/insights/managed-it.jpg", category: "Managed IT", title: "5 Signs Your Small Business Needs Managed IT Services", excerpt: "Is your team spending more time fixing IT issues than growing your business? Here are the clear warning signs that it's time to bring in professional IT management.", date: "May 15, 2026", readTime: "5 min read" },
  { image: "/images/insights/cloud-migration.jpg", category: "Cloud", title: "Cloud Migration for Australian SMBs: A Practical Guide", excerpt: "Moving your business to the cloud doesn't have to be overwhelming. This step-by-step guide breaks down AWS migration for small and medium businesses in Australia.", date: "May 8, 2026", readTime: "7 min read" },
  { image: "/images/insights/nas-backup.jpg", category: "Backup", title: "Why Local NAS Backup Still Matters in 2026", excerpt: "With ransomware attacks up 43% in Australia, the 3-2-1 backup rule is more critical than ever. Here's why a local Synology NAS should be part of your backup strategy.", date: "April 28, 2026", readTime: "4 min read" },
  { image: "/images/insights/ai-automation.jpg", category: "AI & Automation", title: "AI Automation for Small Business: Where to Start", excerpt: "You don't need a data science team to benefit from AI. These practical automation tools can save your SMB 10+ hours per week — starting this month.", date: "April 20, 2026", readTime: "6 min read" },
  { image: "/images/insights/endpoint-security.jpg", category: "Security", title: "Endpoint Security: Protecting Your Remote Workforce", excerpt: "With hybrid work here to stay, securing every laptop and phone is non-negotiable. Learn how modern endpoint management keeps your distributed team safe.", date: "April 12, 2026", readTime: "5 min read" },
  { image: "/images/insights/hardware-upgrade.jpg", category: "Hardware", title: "Hardware Refresh vs Upgrade: Making the Right Call", excerpt: "Before you buy new laptops, consider this: a simple RAM and SSD upgrade can extend your current hardware's life by 3+ years at a fraction of the cost.", date: "April 5, 2026", readTime: "4 min read" },
];

/* ─────────────── VIDEOS ─────────────── */
const videos = [
  {
    thumbnail: "/images/insights/video-security-audit.jpg",
    title: "5-Minute IT Security Audit for Your Business",
    duration: "5:24",
    desc: "Walk through the essential security checks every SMB owner should do. Covers passwords, backups, updates, and network security — no technical knowledge needed.",
    comingSoon: true,
  },
  {
    thumbnail: "/images/insights/video-phishing.jpg",
    title: "How to Spot a Phishing Email in 30 Seconds",
    duration: "3:18",
    desc: "Train your staff to identify phishing attempts before they click. Real examples from Australian businesses, plus the one trick that catches 90% of scam emails.",
    comingSoon: true,
  },
  {
    thumbnail: "/images/insights/video-cloud-vs-onprem.jpg",
    title: "Cloud vs On-Premise: What's Right for Your SMB?",
    duration: "8:45",
    desc: "An honest comparison for Australian small businesses. We break down costs, security, flexibility, and compliance — with real numbers from our client deployments.",
    comingSoon: true,
  },
];

const severityConfig = {
  critical: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", badge: "bg-red-500", label: "CRITICAL" },
  high: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", badge: "bg-orange-500", label: "HIGH" },
  medium: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", badge: "bg-yellow-500", label: "MEDIUM" },
};

const tabs: { key: Category; label: string }[] = [
  { key: "all", label: "All Content" },
  { key: "case-studies", label: "Case Studies" },
  { key: "security", label: "Security Alerts" },
  { key: "blog", label: "Blog" },
  { key: "videos", label: "Videos" },
];

export default function Insights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState<Category>("all");

  const showCaseStudies = activeTab === "all" || activeTab === "case-studies";
  const showSecurity = activeTab === "all" || activeTab === "security";
  const showBlog = activeTab === "all" || activeTab === "blog";
  const showVideos = activeTab === "all" || activeTab === "videos";

  return (
    <section id="insights" ref={ref} className="bg-white py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* ── HEADER ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-10">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 block">Insights Hub</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1A3409] tracking-tight mb-4">
            Knowledge that<br /><span className="text-[#4A5D3A]">protects &amp; grows your business.</span>
          </h2>
          <p className="text-[#4A5D3A] text-lg max-w-2xl">
            Real case studies, security alerts, practical guides, and video explainers for Australian SMBs. Updated weekly by our engineers — no fluff, no marketing speak.
          </p>
        </motion.div>

        {/* ── CATEGORY TABS ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-wrap gap-2 mb-14">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${
                activeTab === t.key
                  ? "bg-[#4A7C2A] text-white shadow-sm"
                  : "bg-[#E8E2CE] text-[#4A5D3A] hover:bg-[#D4CCAE]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </motion.div>

        {/* ════════════════════════════════════════
            CASE STUDIES
        ════════════════════════════════════════ */}
        {showCaseStudies && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#4A7C2A]/10 border border-[#4A7C2A]/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A7C2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl text-[#1A3409]">Project Case Studies</h3>
              <span className="text-[#4A5D3A]/50 text-xs ml-1">Real client results</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {caseStudies.map((cs, i) => (
                <motion.article
                  key={cs.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="group bg-[#E8E2CE] border border-[#D4CCAE] rounded-2xl overflow-hidden hover:border-[#6A9E3A]/40 hover:shadow-md transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={cs.image} alt={cs.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#E8E2CE] to-transparent opacity-50" />
                    <span className="absolute top-4 left-4 bg-[#4A7C2A]/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">{cs.industry}</span>
                  </div>
                  <div className="p-6">
                    <h4 className="font-display font-bold text-[#1A3409] text-base leading-snug mb-3 group-hover:text-[#4A7C2A] transition-colors">{cs.title}</h4>
                    <div className="space-y-2 mb-4">
                      <p className="text-[#4A5D3A] text-xs leading-relaxed"><span className="text-[#E8622A] font-semibold">Problem: </span>{cs.problem}</p>
                      <p className="text-[#4A5D3A] text-xs leading-relaxed"><span className="text-[#6A9E3A] font-semibold">Solution: </span>{cs.solution}</p>
                    </div>
                    <div className="pt-3 border-t border-[#D4CCAE]">
                      <p className="text-[#1A3409] text-xs font-bold"><span className="text-[#A89A40]">Result: </span>{cs.result}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[#4A5D3A]/50 text-xs">{cs.date}</span>
                      <span className="text-[#E8622A] text-xs font-bold tracking-widest uppercase flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">Read Full Story
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            SECURITY ALERTS
        ════════════════════════════════════════ */}
        {showSecurity && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl text-[#1A3409]">Security Alerts</h3>
              <span className="text-[#4A5D3A]/50 text-xs ml-1">Active threats affecting Australian SMBs</span>
            </div>

            <div className="space-y-4">
              {securityAlerts.map((alert, i) => {
                const cfg = severityConfig[alert.severity];
                return (
                  <motion.div
                    key={alert.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    className={`${cfg.bg} border ${cfg.border} rounded-2xl p-6`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex items-center gap-3 md:flex-col md:items-center md:gap-1 md:min-w-[100px]">
                        <span className={`${cfg.badge} text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full`}>{cfg.label}</span>
                        <span className="text-[#4A5D3A]/50 text-xs md:text-center">{alert.date}</span>
                      </div>
                      <div className="flex-grow">
                        <h4 className={`font-display font-bold text-base mb-2 ${cfg.text}`}>{alert.title}</h4>
                        <p className="text-[#4A5D3A] text-sm leading-relaxed mb-3">{alert.summary}</p>
                        <div className="bg-white/60 rounded-xl px-4 py-3 border border-black/5">
                          <p className="text-[#1A3409] text-xs font-semibold mb-1">What you should do right now:</p>
                          <p className="text-[#4A5D3A] text-xs leading-relaxed">{alert.action}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            BLOG ARTICLES
        ════════════════════════════════════════ */}
        {showBlog && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#A89A40]/10 border border-[#A89A40]/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A89A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl text-[#1A3409]">Blog &amp; Guides</h3>
              <span className="text-[#4A5D3A]/50 text-xs ml-1">Practical IT advice for SMB owners</span>
            </div>

            <motion.div variants={staggerContainer} initial="initial" animate={inView ? "animate" : "initial"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <motion.article key={article.title} variants={staggerItem} whileHover={{ y: -4 }} className="group bg-[#E8E2CE] border border-[#D4CCAE] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#6A9E3A]/40 hover:shadow-md">
                  <div className="relative h-48 overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#E8E2CE] to-transparent opacity-60" />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#4A7C2A] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-[#D4CCAE]">{article.category}</span>
                  </div>
                  <div className="p-6">
                    <h4 className="font-display font-bold text-[#1A3409] text-base leading-snug mb-3 group-hover:text-[#4A7C2A] transition-colors">{article.title}</h4>
                    <p className="text-[#4A5D3A] text-sm leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#D4CCAE]">
                      <span className="text-[#4A5D3A]/50 text-xs">{article.date}</span>
                      <span className="text-[#E8622A] text-xs font-bold tracking-widest uppercase flex items-center gap-1 group-hover:gap-2 transition-all">Read More
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        )}

        {/* ════════════════════════════════════════
            VIDEOS
        ════════════════════════════════════════ */}
        {showVideos && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#E8622A]/10 border border-[#E8622A]/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8622A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl text-[#1A3409]">Video Explainers</h3>
              <span className="text-[#4A5D3A]/50 text-xs ml-1">Short, practical videos — no jargon</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videos.map((vid, i) => (
                <motion.div
                  key={vid.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="group bg-[#1A3409] border border-[#2A4A1A] rounded-2xl overflow-hidden hover:border-[#6A9E3A]/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all" />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#E8622A" stroke="none">
                          <path d="m8 5 14 7-14 7V5Z"/>
                        </svg>
                      </div>
                    </div>
                    {/* Duration badge */}
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded">{vid.duration}</span>
                    {/* Coming soon overlay */}
                    {vid.comingSoon && (
                      <div className="absolute top-3 left-3 bg-[#E8622A] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                        Coming Soon
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h4 className="font-display font-bold text-white text-base leading-snug mb-2">{vid.title}</h4>
                    <p className="text-[#7A9E7E] text-xs leading-relaxed">{vid.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            NEWSLETTER CTA
        ════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#4A7C2A] border border-[#6A9E3A]/30 rounded-2xl p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-2">Get weekly insights delivered to your inbox</h3>
              <p className="text-[#C4D4A8] text-sm max-w-lg">
                One email every Friday. Security alerts, case studies, and practical IT tips written for Australian SMB owners. No spam, unsubscribe anytime.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 min-w-[320px]">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-[#1A3409]/40 border border-white/15 rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#A89A40]/40 transition-colors flex-grow"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#A89A40] text-[#1A3409] px-6 py-3.5 rounded-xl font-display font-bold text-sm hover:bg-[#B8AA50] transition-colors whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
