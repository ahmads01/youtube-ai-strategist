
import Link from "next/link";
import SignupForm from "@/components/auth/signup_form";

export default function SignupPage() {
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
            Create your account
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Start building smarter YouTube content with AI.
          </p>
        </div>

        <SignupForm />
      </div>
    </main>
  );
}
