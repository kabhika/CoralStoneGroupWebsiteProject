import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Play, Film, ExternalLink } from "lucide-react";
import { listVideos, deleteVideo, supabase } from "@/lib/supabase/client";

interface VideoItem {
  name: string; id: string; created_at: string;
  metadata?: { size?: number; mimetype?: string };
  publicUrl: string;
}

export default function VideoGallery() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const loadVideos = async () => {
    setLoading(true);
    try { const data = await listVideos(); setVideos(data as VideoItem[]); } catch { /* silent */ }
    finally { setLoading(false); }
  };

  useEffect(() => { loadVideos(); }, []);

  const handleDelete = async (name: string) => {
    setDeleting(name);
    try { await deleteVideo(`uploads/${name}`); setVideos((prev) => prev.filter((v) => v.name !== name)); } catch (err) { console.error(err); }
    finally { setDeleting(null); }
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return "Unknown";
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!supabase) {
    return (
      <div className="text-center py-12 bg-[#E8E2CE] border border-[#D4CCAE] rounded-2xl">
        <Film className="w-10 h-10 text-[#4A5D3A]/30 mx-auto mb-3" />
        <p className="text-[#4A5D3A] text-sm">Connect Supabase to view and manage your videos.</p>
      </div>
    );
  }

  if (loading) return <div className="flex items-center justify-center py-16"><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-8 h-8 border-2 border-[#4A7C2A] border-t-transparent rounded-full" /></div>;

  if (videos.length === 0) {
    return (
      <div className="text-center py-16">
        <Film className="w-12 h-12 text-[#4A5D3A]/30 mx-auto mb-4" />
        <p className="text-[#4A5D3A] text-sm">No videos uploaded yet. Upload your first video above.</p>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <h3 className="font-display font-bold text-xl text-[#1A3409] mb-6">Your Videos ({videos.length})</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <motion.div key={video.name} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#E8E2CE] border border-[#D4CCAE] rounded-xl overflow-hidden group hover:border-[#6A9E3A]/30 transition-colors">
            <div className="relative aspect-video bg-[#D4CCAE] cursor-pointer" onClick={() => setSelectedVideo(video.publicUrl)}>
              <video src={video.publicUrl} className="w-full h-full object-cover" preload="metadata" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-[#E8622A] flex items-center justify-center"><Play className="w-5 h-5 text-white ml-0.5" /></div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-[#1A3409] text-sm font-medium truncate mb-1">{video.name}</p>
              <div className="flex items-center justify-between">
                <span className="text-[#4A5D3A] text-xs">{formatSize(video.metadata?.size)}</span>
                <div className="flex items-center gap-2">
                  <a href={video.publicUrl} target="_blank" rel="noopener noreferrer" className="text-[#4A5D3A] hover:text-[#4A7C2A] transition-colors" onClick={(e) => e.stopPropagation()}><ExternalLink className="w-4 h-4" /></a>
                  <button onClick={() => handleDelete(video.name)} disabled={deleting === video.name} className="text-[#4A5D3A] hover:text-red-500 transition-colors disabled:opacity-50"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {selectedVideo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedVideo(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <video src={selectedVideo} controls autoPlay className="w-full rounded-xl" />
              <p className="text-center text-[#7A9E7E] text-sm mt-4">Click outside to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
