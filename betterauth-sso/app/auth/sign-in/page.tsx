import SignInForm from "@/components/auth/SignInForm";

export default function SignInPage({
  searchParams,
}: {
  searchParams: { redirect?: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="text-3xl font-bold text-center">Sign In</h2>
          <p className="mt-2 text-center text-gray-600">
            Sign in to your account
          </p>
        </div>

        <SignInForm redirectUrl={searchParams.redirect} />

        <div className="text-center">
          <a href="/auth/sign-up" className="text-blue-600 hover:underline">
            Don't have an account? Sign up
          </a>
        </div>
      </div>
    </div>
  );
}