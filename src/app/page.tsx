
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          YouTube AI Strategist
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Your AI-powered assistant for YouTube research,
          content strategy, video scripts, and thumbnail ideas.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="rounded-lg bg-black px-6 py-3 font-medium text-white hover:bg-gray-800"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-900 hover:bg-gray-100"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
