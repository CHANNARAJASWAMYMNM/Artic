import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

export default async function ArtisansPage() {
  const supabase = await createClient();
  
  // Fetch all users who have registered as a Seller
  const { data: artisans } = await supabase
    .from('artisans')
    .select('*')
    .eq('role', 'Seller');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-earth mb-4">Meet Our Artisans</h1>
        <p className="text-xl text-clay max-w-2xl mx-auto">
          Behind every piece of art is a story. Discover the talented creators shaping clay, weaving textiles, and forging masterpieces across the globe.
        </p>
      </div>

      {!artisans || artisans.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-clay text-lg">No artisans have opened their shops yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="bg-white border border-sand rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="w-16 h-16 bg-sand/40 rounded-full flex items-center justify-center text-2xl font-bold text-earth mb-4">
                  {artisan.full_name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <h3 className="text-2xl font-bold text-earth mb-1">{artisan.full_name || 'Anonymous Artisan'}</h3>
                {artisan.location && (
                  <p className="text-terracotta text-sm font-semibold mb-4">📍 {artisan.location}</p>
                )}
                
                {artisan.craft_details && (
                  <div className="mb-4">
                    <span className="bg-sand/30 text-earth text-xs px-2 py-1 rounded font-medium">
                      {artisan.craft_details}
                    </span>
                  </div>
                )}

                <p className="text-clay text-sm line-clamp-3 mb-6">
                  {artisan.story || 'This artisan is still writing their story.'}
                </p>

                <Link 
                  href={`/products?seller=${artisan.id}`}
                  className="inline-block text-terracotta font-bold hover:underline"
                >
                  View their creations &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
