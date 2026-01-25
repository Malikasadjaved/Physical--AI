import { redirect } from "next/navigation";
import SignUpForm from "@/components/auth/SignUpForm";

export default function SignUpPage({
  searchParams,
}: {
  searchParams: { redirect?: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="text-3xl font-bold text-center">Create Account</h2>
          <p className="mt-2 text-center text-gray-600">
            Sign up to continue to the application
          </p>
        </div>

        <SignUpForm redirectUrl={searchParams.redirect} />

        <div className="text-center">
          <a href="/auth/sign-in" className="text-blue-600 hover:underline">
            Already have an account? Sign in
          </a>
        </div>
      </div>
    </div>
  );
}