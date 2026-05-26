'use client';
import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: 'Customer' // Everyone starts as a customer, they select role later
        }
      }
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      router.push('/login?message=Check your email to confirm your account');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 border border-sand rounded-lg bg-white shadow-lg mb-12">
      <h1 className="text-3xl font-serif font-bold text-earth text-center mb-6">Create an Account</h1>
      
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-earth mb-1">Full Name</label>
          <input 
            type="text" 
            required 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta focus:border-terracotta outline-none text-earth"
            placeholder="Jane Doe"
          />
        </div>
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
          className="w-full bg-terracotta text-white py-3 rounded-md font-semibold hover:bg-opacity-90 transition-colors mt-6 disabled:opacity-50"
        >
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>
      <div className="mt-6 text-center text-clay text-sm">
        Already have an account? <Link href="/login" className="text-earth hover:underline font-semibold">Sign in</Link>
      </div>
    </div>
  );
}
