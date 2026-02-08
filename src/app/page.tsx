import { createClient } from "@/utils/supabase/server";
import { logout } from "./(auth)/actions";
import { redirect } from "next/navigation";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-indigo-600">
                AuthSystem
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden sm:block">
                {user.email}
              </span>
              <form action={logout}>
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. Main Dashboard Content */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back to your secure session.
          </p>
        </div>

        {/* 3. Info Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: User Profile */}
          <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                User Identity
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">
                {user.email?.split("@")[0]}
              </dd>
              <div className="mt-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active Session
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Technical Details */}
          <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                Supabase User ID
              </dt>
              <dd className="mt-1 text-xs font-mono bg-gray-50 p-2 rounded text-gray-600 break-all">
                {user.id}
              </dd>
              <p className="mt-3 text-xs text-gray-400">
                Unique identifier from your database
              </p>
            </div>
          </div>

          {/* Card 3: Session Info */}
          <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                Last Sign In
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {new Date(user.last_sign_in_at || "").toLocaleString()}
              </dd>
              <p className="mt-3 text-xs text-gray-400">
                Recorded via Supabase Auth
              </p>
            </div>
          </div>
        </div>

        {/* 4. Empty State Placeholder (for future features) */}
        <div className="mt-8 bg-white shadow sm:rounded-lg border border-gray-200 border-dashed p-12 text-center">
          <h3 className="mt-2 text-sm font-semibold text-gray-900">
            No projects yet
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            This is where your protected application content will go.
          </p>
        </div>
      </main>
    </div>
  );
}
