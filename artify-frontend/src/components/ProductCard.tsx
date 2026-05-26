'use client';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  artisan: string;
  imageUrl: string;
}

export default function ProductCard({ id, name, price, artisan, imageUrl }: ProductCardProps) {
  return (
    <div className="group rounded-lg overflow-hidden border border-sand bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-64 w-full bg-sand/20">
        <img 
          src={imageUrl} 
          alt={name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop';
          }}
        />
      </div>
      <div className="p-4">
        <p className="text-sm text-clay mb-1">{artisan}</p>
        <h3 className="text-lg font-semibold text-earth mb-2 line-clamp-1">{name}</h3>
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold text-terracotta">₹{price.toFixed(2)}</p>
          <Link 
            href={`/products/${id}`}
            className="bg-earth text-beige px-4 py-2 rounded text-sm hover:bg-clay transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
