import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

// Only create client if credentials are available
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : null;

// Video-related helpers
export const VIDEO_BUCKET = "coralstone-videos";

function checkSupabase() {
  if (!supabase) {
    throw new Error(
      "Supabase not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables."
    );
  }
  return supabase;
}

export async function uploadVideo(file: File) {
  const client = checkSupabase();
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
  const filePath = `uploads/${fileName}`;

  const { data, error } = await client.storage
    .from(VIDEO_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw error;

  const {
    data: { publicUrl },
  } = client.storage.from(VIDEO_BUCKET).getPublicUrl(filePath);

  return {
    path: data.path,
    publicUrl,
    fileName: file.name,
  };
}

export async function deleteVideo(path: string) {
  const client = checkSupabase();
  const { error } = await client.storage.from(VIDEO_BUCKET).remove([path]);
  if (error) throw error;
}

export async function listVideos() {
  const client = checkSupabase();
  const { data, error } = await client.storage
    .from(VIDEO_BUCKET)
    .list("uploads", {
      limit: 100,
      offset: 0,
      sortBy: { column: "created_at", order: "desc" },
    });

  if (error) throw error;

  return (
    data?.map((file) => {
      const {
        data: { publicUrl },
      } = client.storage
        .from(VIDEO_BUCKET)
        .getPublicUrl(`uploads/${file.name}`);
      return {
        ...file,
        publicUrl,
      };
    }) || []
  );
}
