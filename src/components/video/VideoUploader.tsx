import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Video, Check, AlertCircle } from "lucide-react";
import { uploadVideo, supabase } from "@/lib/supabase/client";

interface VideoUploaderProps {
  onUploadComplete?: (url: string) => void;
}

export default function VideoUploader({ onUploadComplete }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ success: boolean; message: string; url?: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); }, []);
  const handleDragLeave = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); }, []);
  const handleDrop = useCallback(async (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); const file = e.dataTransfer.files[0]; if (file) await processFile(file); }, []);
  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (file) await processFile(file); }, []);

  const processFile = async (file: File) => {
    if (!file.type.startsWith("video/")) { setResult({ success: false, message: "Please select a video file." }); return; }
    if (file.size > 500 * 1024 * 1024) { setResult({ success: false, message: "File size must be under 500MB." }); return; }
    setUploading(true); setProgress(0); setResult(null);
    try { const data = await uploadVideo(file); setResult({ success: true, message: "Video uploaded successfully!", url: data.publicUrl }); onUploadComplete?.(data.publicUrl); }
    catch (err: unknown) { setResult({ success: false, message: err instanceof Error ? err.message : "Upload failed" }); }
    finally { setUploading(false); }
  };

  if (!supabase) {
    return (
      <div className="bg-[#E8E2CE] border border-[#6A9E3A]/20 rounded-2xl p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-[#6A9E3A]/10 border border-[#6A9E3A]/20 flex items-center justify-center mx-auto mb-4">
          <Video className="w-6 h-6 text-[#4A7C2A]" />
        </div>
        <p className="text-[#1A3409] font-display font-semibold mb-2">Supabase Not Connected</p>
        <p className="text-[#4A5D3A] text-sm mb-4">Video upload requires Supabase configuration.</p>
        <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#E8622A] text-white px-6 py-2.5 rounded-lg font-display font-semibold text-sm hover:bg-[#D45520] transition-colors">Create Supabase Project →</a>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}
        animate={{ borderColor: isDragging ? "#6A9E3A" : "#D4CCAE", backgroundColor: isDragging ? "rgba(106,158,58,0.05)" : "#E8E2CE" }}
        className="relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors">
        <input ref={fileInputRef} type="file" accept="video/*" onChange={handleFileSelect} className="hidden" />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#6A9E3A]/10 border border-[#6A9E3A]/20 flex items-center justify-center">
            {uploading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Upload className="w-7 h-7 text-[#4A7C2A]" /></motion.div> : <Video className="w-7 h-7 text-[#4A7C2A]" />}
          </div>
          <div>
            <p className="text-[#1A3409] font-display font-semibold text-base mb-1">{uploading ? "Uploading..." : "Drop your video here"}</p>
            <p className="text-[#4A5D3A] text-sm">{uploading ? "Please wait while we upload your video" : "or click to browse. MP4, MOV, AVI, WebM (max 500MB)"}</p>
          </div>
        </div>
        {uploading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
            <div className="h-2 bg-[#D4CCAE] rounded-full overflow-hidden"><motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} className="h-full bg-[#4A7C2A] rounded-full" /></div>
            <p className="text-[#4A5D3A] text-xs mt-2">{progress}% complete</p>
          </motion.div>
        )}
      </motion.div>
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`mt-4 p-4 rounded-xl flex items-start gap-3 ${result.success ? "bg-[#6A9E3A]/8 border border-[#6A9E3A]/20" : "bg-red-50 border border-red-200"}`}>
            {result.success ? <Check className="w-5 h-5 text-[#4A7C2A] flex-shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />}
            <div>
              <p className={`text-sm font-medium ${result.success ? "text-[#4A7C2A]" : "text-red-600"}`}>{result.success ? "Success" : "Error"}</p>
              <p className="text-[#4A5D3A] text-sm mt-0.5">{result.message}</p>
              {result.url && <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-[#4A7C2A] text-xs mt-2 inline-block hover:underline">View Video →</a>}
            </div>
            <button onClick={() => setResult(null)} className="ml-auto text-[#4A5D3A] hover:text-[#1A3409]"><X className="w-4 h-4" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
