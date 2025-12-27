"use client";

import { createUser } from "@/app/actions/users";
import { useRouter } from "next/navigation";

export default function AuthForm() {
  const router = useRouter();

  const handleCreateUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const username = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    createUser({ username, email, password });
    router.refresh();
  };

  return (
    <>
      <form onSubmit={handleCreateUser} className="mt-8 flex flex-col">
        <label htmlFor="name">Name:</label>
        <input className="my-2 p-2 border border-white" type="text" id="name" name="name" autoComplete="off" required />
        <label htmlFor="email">Email:</label>
        <input className="my-2 p-2 border border-white" type="email" id="email" name="email" autoComplete="off" required />
        <label htmlFor="password">Password:</label>
        <input className="my-2 p-2 border border-white" type="password" id="password" name="password" autoComplete="off" required />
        <button className="my-2 p-2 border bg-white text-black cursor-pointer" type="submit">Submit</button>
      </form>
    </>
  )
}