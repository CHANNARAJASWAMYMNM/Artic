import { use } from 'react';
import Link from 'next/link';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { createClient } from "@/utils/supabase/server";
import AddToCartButton from '@/components/AddToCartButton';

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = await params;
  const supabase = await createClient();

  // Fetch single product from Supabase
  const { data: product, error } = await supabase
    .from('products')
    .select(`
      *,
      artisans (
        full_name
      )
    `)
    .eq('id', unwrappedParams.id)
    .single();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl text-earth">Product not found.</h1>
        <Link href="/products" className="text-terracotta hover:underline mt-4 inline-block">Back to Products</Link>
      </div>
    );
  }

  // Derive display values
  const imageUrl = product.image_urls?.[0] || 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop';
  const artisanName = product.artisans?.full_name || 'Unknown Artisan';
  
  // Client-side interactions for quantity would normally be handled in a client component, 
  // but for Server Components we just present the structure and handle state via interactive child components if needed.
  // For MVP, we render the static layout.
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="rounded-lg overflow-hidden border border-sand bg-sand/10 h-[500px]">
          <img 
            src={imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <nav className="text-sm text-clay">
            <Link href="/" className="hover:underline">Home</Link> &gt; <Link href="/products" className="hover:underline">Products</Link> &gt; {product.name}
          </nav>

          <h1 className="text-4xl font-serif font-bold text-earth">{product.name}</h1>
          <Link href={`/artisans`} className="text-lg text-clay hover:text-terracotta transition-colors inline-block">
            by {artisanName}
          </Link>

          <div className="flex items-center space-x-2">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill={i < Math.floor(product.rating || 0) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-sm text-clay">({product.num_reviews} reviews)</span>
          </div>

          <p className="text-3xl font-bold text-terracotta">${Number(product.price).toFixed(2)}</p>
          
          <p className="text-earth/80 leading-relaxed">
            {product.description}
          </p>

          <div className="pt-6 border-t border-sand">
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-earth font-medium">Available:</span>
              <span className="text-clay">{product.count_in_stock} in stock</span>
            </div>

            <div className="flex gap-4">
              <AddToCartButton product={{
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: imageUrl,
                count_in_stock: product.count_in_stock
              }} />
              <button className="p-3 border border-clay text-clay rounded-md hover:bg-sand transition-colors">
                <Heart size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
