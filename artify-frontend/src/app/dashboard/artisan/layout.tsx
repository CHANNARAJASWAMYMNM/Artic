'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Package, ShoppingBag } from 'lucide-react';

export default function ArtisanDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Profile Settings', href: '/dashboard/artisan', icon: User },
    { name: 'My Products', href: '/dashboard/artisan/products', icon: Package },
    { name: 'Orders', href: '/dashboard/artisan/orders', icon: ShoppingBag },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-earth mb-8">Artisan Dashboard</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                    isActive 
                      ? 'bg-earth text-beige font-semibold' 
                      : 'text-earth hover:bg-sand/30'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-white border border-sand p-6 rounded-lg shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
}
