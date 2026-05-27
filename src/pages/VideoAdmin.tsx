import { motion } from "framer-motion";
import VideoUploader from "@/components/video/VideoUploader";
import VideoGallery from "@/components/video/VideoGallery";
import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "react-router";

export default function VideoAdmin() {
  return (
    <div className="min-h-screen bg-[#E8E2CE]">
      <header className="border-b border-[#D4CCAE] bg-white/95 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-[#4A5D3A] hover:text-[#2D5016] transition-colors flex items-center gap-2 text-sm"><ArrowLeft className="w-4 h-4" />Back</Link>
            <div className="w-px h-6 bg-[#D4CCAE]" />
            <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-[#4A7C2A]" /><span className="font-display font-bold text-[#1A3409] text-lg">Video Manager</span></div>
          </div>
          <span className="text-[#4A5D3A] text-xs">CoralStone Internal</span>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span className="text-[#6A9E3A] text-xs font-semibold tracking-widest uppercase border-l-2 border-[#6A9E3A] pl-3 mb-4 block">Admin</span>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-[#1A3409] tracking-tight mb-2">Upload & Manage Videos</h1>
          <p className="text-[#4A5D3A] text-base max-w-lg">Upload customer testimonials, service demos, and training videos to your Supabase storage bucket.</p>
        </motion.div>
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-[#D4CCAE] rounded-2xl p-8 shadow-sm">
          <h2 className="font-display font-semibold text-[#1A3409] text-lg mb-6">Upload New Video</h2>
          <VideoUploader />
        </motion.section>
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 bg-white border border-[#D4CCAE] rounded-2xl p-8 shadow-sm">
          <VideoGallery />
        </motion.section>
      </main>
    </div>
  );
}
