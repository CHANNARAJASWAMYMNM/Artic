'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const message = searchParams.get('message');
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
    } else {
      router.push('/');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 border border-sand rounded-lg bg-white shadow-lg">
      <h1 className="text-3xl font-serif font-bold text-earth text-center mb-6">Welcome Back</h1>
      
      {message && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm text-center">{message}</div>}
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-earth mb-1">Email</label>
          <input 
            type="email" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta focus:border-terracotta outline-none text-earth"
            placeholder="artisan@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-earth mb-1">Password</label>
          <input 
            type="password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta focus:border-terracotta outline-none text-earth"
            placeholder="••••••••"
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-earth text-beige py-3 rounded-md font-semibold hover:bg-clay transition-colors disabled:opacity-50"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
      <div className="mt-6 text-center text-clay text-sm">
        Don't have an account? <Link href="/register" className="text-terracotta hover:underline font-semibold">Sign up</Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}
