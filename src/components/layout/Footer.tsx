import { CONTACT } from "@/config/contact";

export default function Footer() {
  return (
    <footer className="bg-[#2D5016] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/images/CoralStoneLogo-NoBackground.png?v=3" alt="CoralStone" className="object-contain h-10 w-auto" />
            <div>
              <p className="font-display font-bold text-base text-white">Coral<span className="text-[#E8622A]">Stone</span><span className="text-[#C4D4A8] font-body font-normal text-sm ml-2">Services Group</span></p>
              <p className="text-xs text-[#C4D4A8]/60">&copy; {CONTACT.year} {CONTACT.companyName} Pty Ltd &middot; {CONTACT.location}</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <a href={`mailto:${CONTACT.email}`} className="text-xs text-[#C4D4A8] hover:text-white transition-colors">{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-xs text-[#C4D4A8] hover:text-white transition-colors">{CONTACT.phone}</a>
          </div>
          <nav className="flex gap-6">
            {["Services", "Web Design", "Insights", "Pricing", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs text-[#C4D4A8] hover:text-white transition-colors">{item}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
