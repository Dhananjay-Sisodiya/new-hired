import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a single client instance
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

// Create authenticated Supabase client with JWT token
export async function supabaseClient(token) {
  return createClient(supabaseUrl, supabaseKey, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });
}

// Improved upload function
export async function uploadFile(bucket, path, file) {
  if (!file) throw new Error("No file provided");
  const { data, error } = await supabase.storage.from(bucket).upload(path, file);
  if (error) throw new Error(error.message);
  return data;
}