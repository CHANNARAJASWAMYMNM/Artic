import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { createClient } from "@/utils/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  let userProfile = null;
  if (user) {
    const { data } = await supabase.from('artisans').select('*').eq('id', user.id).single();
    userProfile = data;
  }

  // Fetch some real featured products if available, else fallback
  const { data: featuredData } = await supabase
    .from('products')
    .select(`*, artisans(full_name)`)
    .limit(4);
    
  const featuredProducts = featuredData && featuredData.length > 0 ? featuredData.map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    artisan: p.artisans?.full_name || 'Unknown',
    imageUrl: p.image_urls?.[0] || "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop"
  })) : [
    {
      id: "1",
      name: "Hand-thrown Terracotta Vase",
      price: 45.0,
      artisan: "Elena's Clayworks",
      imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: "2",
      name: "Rustic Ceramic Mug",
      price: 22.0,
      artisan: "Street Potter Studio",
      imageUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Auth State / Role Selection */}
      {user ? (
        <section className="w-full bg-sand/20 py-12 px-4 border-b border-sand">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-serif font-bold text-earth">Welcome back, {userProfile?.full_name || 'Artisan'}!</h2>
            <p className="text-clay">How would you like to continue today?</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
              <Link 
                href="/products" 
                className="flex-1 max-w-sm bg-white border border-clay p-8 rounded-lg shadow-sm hover:shadow-md hover:border-terracotta transition-all group"
              >
                <h3 className="text-2xl font-bold text-earth mb-2 group-hover:text-terracotta">Buy Creations</h3>
                <p className="text-clay mb-4 text-sm">Browse the marketplace and discover unique handcrafted items.</p>
                <span className="text-terracotta font-semibold">Go to Customer Profile &rarr;</span>
              </Link>

              <Link 
                href="/dashboard/artisan" 
                className="flex-1 max-w-sm bg-earth border border-earth p-8 rounded-lg shadow-sm hover:shadow-md transition-all group"
              >
                <h3 className="text-2xl font-bold text-beige mb-2 group-hover:text-sand">Sell Creations</h3>
                <p className="text-sand/80 mb-4 text-sm">Manage your store, upload new products, and track orders.</p>
                <span className="text-sand font-semibold group-hover:text-white">Go to Artisan Profile &rarr;</span>
              </Link>
              
              {userProfile?.role === 'Admin' && (
                <Link 
                  href="/dashboard/admin" 
                  className="flex-1 max-w-sm bg-red-50 border border-red-200 p-8 rounded-lg shadow-sm hover:shadow-md hover:border-red-400 transition-all group"
                >
                  <h3 className="text-2xl font-bold text-red-800 mb-2 group-hover:text-red-600">Manage Platform</h3>
                  <p className="text-red-600/80 mb-4 text-sm">Access the secure admin panel to manage users and platform settings.</p>
                  <span className="text-red-700 font-semibold">Enter Admin Dashboard &rarr;</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="w-full bg-sand/30 py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-earth">
              Stories Molded in Clay
            </h1>
            <p className="text-xl text-clay max-w-2xl mx-auto">
              Discover authentic handcrafted pottery, ceramics, and arts directly from street artisans around the world.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <Link 
                href="/products" 
                className="bg-terracotta text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-opacity-90 transition-all shadow-md"
              >
                Shop Collection
              </Link>
              <Link 
                href="/register" 
                className="bg-white border-2 border-clay text-clay px-8 py-3 rounded-md text-lg font-semibold hover:bg-clay hover:text-white transition-all"
              >
                Join Artify
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="w-full max-w-7xl mx-auto py-16 px-4 md:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-earth mb-2">Featured Creations</h2>
            <p className="text-clay">Handpicked masterpieces from our artisans</p>
          </div>
          <Link href="/products" className="text-terracotta font-semibold hover:underline">
            View All &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Artisan Spotlight */}
      <section className="w-full bg-earth text-sand py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-square relative rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1565193566173-7a0cb3d90403?q=80&w=1000&auto=format&fit=crop" 
              alt="Artisan working on pottery wheel" 
              className="object-cover w-full h-full"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold text-beige">Meet The Makers</h2>
            <p className="text-lg leading-relaxed">
              Every piece on Artify carries the soul of its creator. We connect you directly with street artisans, ensuring they receive fair compensation for their invaluable craft.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              When you buy from Artify, you aren't just purchasing a product; you are supporting a dream, a family, and a lifelong tradition of handmade artistry.
            </p>
            <Link 
              href="/artisans" 
              className="inline-block bg-sand text-earth px-8 py-3 rounded-md text-lg font-semibold hover:bg-beige transition-colors"
            >
              Read Their Stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
