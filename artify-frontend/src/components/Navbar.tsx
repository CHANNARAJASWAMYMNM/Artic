'use client';
import Link from 'next/link';
import { ShoppingCart, User, Menu, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { cartCount } = useCart();
  const [user, setUser] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setDropdownOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="bg-earth text-beige sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-sand">
              Artify
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/products" className="hover:text-sand transition-colors">Shop</Link>
            <Link href="/artisans" className="hover:text-sand transition-colors">Artisans</Link>
            <Link href="/about" className="hover:text-sand transition-colors">Our Story</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/cart" className="hover:text-sand transition-colors relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-terracotta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="hidden md:block">
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-2 hover:text-sand transition-colors focus:outline-none"
                  >
                    <div className="bg-sand/20 p-1.5 rounded-full">
                      <User size={20} />
                    </div>
                    <ChevronDown size={16} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 border border-sand/30 text-earth">
                      <div className="px-4 py-3 border-b border-sand/30">
                        <p className="text-sm font-medium truncate">{user.email}</p>
                        <p className="text-xs text-clay truncate mt-0.5">Welcome back</p>
                      </div>
                      
                      <Link 
                        href="/dashboard/artisan" 
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center px-4 py-2 text-sm hover:bg-sand/10 transition-colors"
                      >
                        <LayoutDashboard size={16} className="mr-2 text-clay" />
                        Dashboard
                      </Link>
                      
                      <button 
                        onClick={handleSignOut}
                        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-sand/30"
                      >
                        <LogOut size={16} className="mr-2" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="hover:text-sand transition-colors flex items-center gap-2">
                  <User size={24} />
                  <span className="text-sm font-medium">Log In</span>
                </Link>
              )}
            </div>

            <button className="md:hidden hover:text-sand">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
