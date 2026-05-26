'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function ArtisanProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  
  const supabase = createClient();

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('artisans').select('*').eq('id', user.id).single();
        if (data) {
          setProfile(data);
          // If they don't have the seller role yet, maybe we should update it eventually, 
          // but they are in the artisan dashboard, so let's treat them as an artisan.
        }
      }
      setLoading(false);
    }
    loadProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const { error } = await supabase
      .from('artisans')
      .update({
        full_name: profile.full_name,
        story: profile.story,
        craft_details: profile.craft_details,
        location: profile.location,
        role: 'Seller' // Ensure role is updated to Seller when they save their profile
      })
      .eq('id', profile.id);

    if (error) {
      setMessage('Error saving profile: ' + error.message);
    } else {
      setMessage('Profile updated successfully!');
    }
    setSaving(false);
  };

  if (loading) return <div>Loading profile...</div>;
  if (!profile) return <div>Please log in.</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-earth mb-6">Profile Settings</h2>
      
      {message && (
        <div className={`p-4 rounded-md mb-6 ${message.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-earth mb-1">Full Name / Store Name</label>
          <input 
            type="text" 
            required
            value={profile.full_name || ''}
            onChange={(e) => setProfile({...profile, full_name: e.target.value})}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta outline-none text-earth"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-earth mb-1">Location</label>
          <input 
            type="text" 
            placeholder="e.g. Oaxaca, Mexico or Portland, OR"
            value={profile.location || ''}
            onChange={(e) => setProfile({...profile, location: e.target.value})}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta outline-none text-earth"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-earth mb-1">Your Story</label>
          <p className="text-xs text-clay mb-2">Tell customers about your background, inspiration, and journey as an artisan.</p>
          <textarea 
            rows={5}
            value={profile.story || ''}
            onChange={(e) => setProfile({...profile, story: e.target.value})}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta outline-none text-earth resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-earth mb-1">Craft Details & Materials</label>
          <p className="text-xs text-clay mb-2">What materials and techniques do you use?</p>
          <input 
            type="text" 
            placeholder="e.g. Wheel-thrown stoneware, natural ash glazes"
            value={profile.craft_details || ''}
            onChange={(e) => setProfile({...profile, craft_details: e.target.value})}
            className="w-full px-4 py-2 border border-clay rounded-md focus:ring-terracotta outline-none text-earth"
          />
        </div>

        <div className="pt-4 border-t border-sand">
          <button 
            type="submit" 
            disabled={saving}
            className="bg-earth text-beige px-6 py-2 rounded-md font-semibold hover:bg-clay transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
