export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          YouTube AI Strategist
        </h1>

        <p className="mt-6 text-lg text-gray-500">
          Research smarter, plan better, and create YouTube content with AI.
        </p>

        <button className="mt-8 rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800">
          Get Started
        </button>
      </div>
    </main>
  );
}
