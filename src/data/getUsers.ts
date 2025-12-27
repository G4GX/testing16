import { cacheTag } from "next/cache";
import { supabase } from "../lib/supabase/client";

export async function getUsers() {
  "use cache";
  cacheTag("users");
  
  const { data, error } = await supabase
    .from("users")
    .select("id, username, email");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}