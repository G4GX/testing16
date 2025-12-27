"use server";

import { supabase } from "@/lib/supabase/client";
import { updateTag } from "next/cache";

type TCreateUser = {
  username: string;
  email: string;
  password: string;
};

export async function createUser({ username, email, password }: TCreateUser) {
  const { error } = await supabase.from("users").insert([{ username, email, password }]);

  if (error) {
    throw new Error(error.message);
  }

  updateTag("users");
}

export async function deleteUser(userId: number) {
  const { error } = await supabase.from("users").delete().eq("id", userId);

  if (error) {
    throw new Error(error.message);
  }

  updateTag("users");
}