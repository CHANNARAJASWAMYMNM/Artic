import ProductCard from "@/components/ProductCard";
import { createClient } from "@/utils/supabase/server";

export default async function ProductsPage() {
  const supabase = await createClient();
  
  // Fetch products from Supabase, including the artisan's full_name
  const { data: productsData, error } = await supabase
    .from('products')
    .select(`
      *,
      artisans (
        full_name
      )
    `);

  // Fallback to empty array if no products or error
  const products = productsData || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-earth mb-8">All Products</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 space-y-6">
          <div>
            <h3 className="font-semibold text-lg text-earth mb-3">Categories</h3>
            <ul className="space-y-2 text-clay">
              <li><label className="flex items-center space-x-2"><input type="checkbox" className="rounded text-terracotta focus:ring-terracotta" /> <span>Pottery & Ceramics</span></label></li>
              <li><label className="flex items-center space-x-2"><input type="checkbox" className="rounded text-terracotta focus:ring-terracotta" /> <span>Woodworking</span></label></li>
              <li><label className="flex items-center space-x-2"><input type="checkbox" className="rounded text-terracotta focus:ring-terracotta" /> <span>Textiles</span></label></li>
              <li><label className="flex items-center space-x-2"><input type="checkbox" className="rounded text-terracotta focus:ring-terracotta" /> <span>Glass Art</span></label></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-earth mb-3">Price Range</h3>
            <input type="range" min="0" max="200" className="w-full accent-terracotta" />
            <div className="flex justify-between text-sm text-clay mt-2">
              <span>$0</span>
              <span>$200+</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-12 bg-sand/20 rounded-lg border border-sand">
              <p className="text-clay text-xl mb-4">No products found.</p>
              <p className="text-earth text-sm">Become an Artisan to add the first creation!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard 
                  key={product.id} 
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  artisan={product.artisans?.full_name || 'Unknown Artisan'}
                  imageUrl={product.image_urls?.[0] || 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop'} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
