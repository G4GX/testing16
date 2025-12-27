import { Suspense } from "react";
import UserDataServer from "@/components/UserDataServer";
import Link from "next/link";

export default function page({ searchParams }: { searchParams: Promise<{name ?: string | undefined, age ?: number | undefined}> }) {
  return (
    <main className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-4xl">About Page</h1>
      <Link href="/" className="ml-4 text-blue-500 underline">Go to Home Page</Link>
      <Suspense fallback={<div>Loading...</div>}>
        <GetParams searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<div>Loading user data...</div>}>
        <UserDataServer />
      </Suspense>
    </main>
  )
}

async function GetParams({ searchParams }: { searchParams: Promise<{name ?: string | undefined, age ?: number | undefined}> }) {
  const { name, age } = await searchParams;
  return (
    <div>
      <p className="text-lg mt-4">Name: {name || 'Guest'}</p>
      <p className="text-lg mt-2">Age: {age || 'N/A'}</p>
    </div>
  );
}