import { Suspense } from "react";

type ParamProps = {
  params: Promise<{id: string}>;
  searchParams: Promise<{name ?: string | undefined, age ?: number | undefined}>;
};

export default function page({ params, searchParams }: ParamProps) {
  return (
    <main className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-4xl">About Page</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <GetParams params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

async function GetParams({ params, searchParams }: ParamProps) {
  const { id } = await params;
  const { name, age } = await searchParams;
  return (
    <div>
      <p className="text-lg mt-4">ID: {id}</p>
      <p className="text-lg mt-4">Name: {name || 'Guest'}</p>
      <p className="text-lg mt-2">Age: {age || 'N/A'}</p>
    </div>
  );
}