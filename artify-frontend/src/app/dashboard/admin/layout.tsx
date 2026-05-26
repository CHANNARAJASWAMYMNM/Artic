import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';
import { Users, ShieldAlert } from 'lucide-react';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Security Check: Verify Admin Role
  const { data: profile } = await supabase
    .from('artisans')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'Admin') {
    redirect('/'); // Kick non-admins out to the homepage
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-3 mb-8">
        <ShieldAlert className="text-red-700" size={32} />
        <h1 className="text-4xl font-serif font-bold text-earth">Admin Control Panel</h1>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="flex flex-col space-y-2">
            <Link
              href="/dashboard/admin"
              className="flex items-center space-x-3 px-4 py-3 rounded-md transition-colors bg-earth text-beige font-semibold"
            >
              <Users size={20} />
              <span>User Management</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-white border border-red-200 p-6 rounded-lg shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
}
