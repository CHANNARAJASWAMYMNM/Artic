'use client';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    count_in_stock: number;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl,
      maxStock: product.count_in_stock
    });
    alert('Added to cart!');
  };

  return (
    <button 
      onClick={handleAddToCart}
      disabled={product.count_in_stock < 1}
      className="flex-1 bg-earth text-beige py-3 rounded-md font-semibold hover:bg-clay transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
    >
      <ShoppingCart size={20} /> 
      {product.count_in_stock < 1 ? 'Out of Stock' : 'Add to Cart'}
    </button>
  );
}
