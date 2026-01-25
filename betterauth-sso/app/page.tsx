import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h1 className="text-3xl font-bold text-center text-gray-900">
            BetterAuth SSO Provider
          </h1>
          <p className="mt-2 text-center text-gray-600">
            OAuth2 Single Sign-On Service
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div>
            <Link
              href="/auth/sign-up"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Account
            </Link>
          </div>

          <div>
            <Link
              href="/auth/sign-in"
              className="w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign In
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            This is an OAuth2 SSO provider using BetterAuth and Vercel Postgres
          </p>
        </div>
      </div>
    </div>
  );
}