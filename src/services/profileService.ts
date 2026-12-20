import { supabase } from "../lib/supabase";

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return data;
}

export async function updateProfile(
  userId: string,
  updates: {
    full_name: string;
    campus: string;
  }
) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select();

  if (error) throw error;

  if (!data || data.length === 0) {
    throw new Error(
      "Profile was not updated. Please log out, log back in, and try again."
    );
  }

  return data[0];
}
