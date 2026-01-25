import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: new Headers(),
  });

  if (!session) {
    redirect(`/auth/sign-in?redirect=${encodeURIComponent('/dashboard')}`);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Welcome, {session.user.name || session.user.email}!</h2>
              <p className="text-gray-600 mb-4">You are successfully authenticated with the BetterAuth SSO Provider.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-gray-900">User Information</h3>
                  <ul className="mt-2 space-y-1">
                    <li><span className="text-gray-600">ID:</span> {session.user.id}</li>
                    <li><span className="text-gray-600">Email:</span> {session.user.email}</li>
                    <li><span className="text-gray-600">Name:</span> {session.user.name || 'Not provided'}</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-gray-900">OAuth2 Integration</h3>
                  <p className="mt-2 text-gray-600 text-sm">
                    This SSO provider supports OAuth2 authorization code flow with PKCE.
                    External applications can authenticate users through this service.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="/api/auth/sign-out"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Sign Out
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}