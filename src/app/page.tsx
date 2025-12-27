import AuthForm from "@/components/AuthForm";
import Link from "next/link";
import { Suspense } from "react";
import UserDataServer from "@/components/UserDataServer";

export default async function Home(){
  return (
    <>
      <main className="flex flex-col justify-center items-center min-h-screen">
        <h1 className="text-4xl">Welcome to the Home Page</h1>
        <Link href="/about" className="ml-4 text-blue-500 underline">Go to About Page</Link>
        <AuthForm />
        <Suspense fallback={<div>Loading user data...</div>}>
          <UserDataServer />
        </Suspense>
      </main>
    </>
  );
}