'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { PackageOpen } from 'lucide-react';

export default function ArtisanOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function loadOrders() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Find all order items that belong to products owned by this seller
        // In Supabase, we can query order_items and join products to filter by seller_id
        const { data, error } = await supabase
          .from('order_items')
          .select(`
            id,
            qty,
            price,
            orders (
              id,
              created_at,
              shipping_address
            ),
            products!inner (
              id,
              name,
              seller_id
            )
          `)
          .eq('products.seller_id', user.id)
          .order('id', { ascending: false });

        if (data) {
          setOrders(data);
        } else if (error) {
          console.error("Error fetching orders:", error);
        }
      }
      setLoading(false);
    }
    loadOrders();
  }, []);

  if (loading) return <div className="text-clay">Loading orders...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-earth mb-6">Order History</h2>

      {orders.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-sand rounded-lg bg-sand/5">
          <div className="flex justify-center mb-4 text-clay">
            <PackageOpen size={48} />
          </div>
          <p className="text-clay mb-2">No orders yet.</p>
          <p className="text-sm text-sand font-medium">When customers buy your creations, they will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sand/30 text-earth text-sm uppercase tracking-wider">
                <th className="px-4 py-3 rounded-tl-md">Order Date</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Total Earned</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-tr-md">Shipping Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {orders.map((item) => {
                const order = item.orders;
                const product = item.products;
                const date = order?.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A';
                const total = item.qty * item.price;
                
                return (
                  <tr key={item.id} className="hover:bg-sand/10 transition-colors">
                    <td className="px-4 py-4 text-sm text-earth">{date}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-terracotta">{product?.name}</td>
                    <td className="px-4 py-4 text-sm text-earth">{item.qty}</td>
                    <td className="px-4 py-4 text-sm font-bold text-earth">${total.toFixed(2)}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        {order?.payment_status || 'Paid'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-clay max-w-xs truncate">
                      {order?.shipping_address || 'Address not provided'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
