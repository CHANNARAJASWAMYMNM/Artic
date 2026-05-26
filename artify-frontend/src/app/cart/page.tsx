'use client';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-earth mb-8">Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-12 bg-sand/20 rounded-lg border border-sand">
          <p className="text-clay text-xl mb-4">Your cart is empty.</p>
          <Link href="/products" className="bg-earth text-beige px-6 py-2 rounded hover:bg-clay transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 border border-sand rounded-lg bg-white items-center shadow-sm">
                <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-earth">{item.name}</h3>
                  <p className="text-terracotta font-bold">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-clay rounded text-sm">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-earth hover:bg-sand">-</button>
                    <span className="px-3 border-x border-clay text-earth">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-earth hover:bg-sand">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-clay hover:text-red-500 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-sand/30 p-6 rounded-lg border border-sand h-fit">
            <h2 className="text-2xl font-bold text-earth mb-6">Order Summary</h2>
            <div className="space-y-4 text-earth mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-clay pt-4 flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-terracotta text-white py-3 rounded-md font-semibold hover:bg-opacity-90 transition-colors">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
