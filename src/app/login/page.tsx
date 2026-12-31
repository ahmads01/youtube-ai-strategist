
import Link from "next/link";
import LoginForm from "@/components/auth/login_form";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <Link
          href="/"
          className="text-sm font-medium text-gray-500 hover:text-black"
        >
          ← Back to home
        </Link>

        <div className="mb-8 mt-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Sign in to continue to your AI YouTube Strategist.
          </p>
        </div>

        {params.error === "confirmation_failed" && (
          <p role="alert" className="mb-5 text-sm text-red-600">
            Email confirmation failed. Please try registering again or contact support.
          </p>
        )}

        <LoginForm />
      </div>
    </main>
  );
}
