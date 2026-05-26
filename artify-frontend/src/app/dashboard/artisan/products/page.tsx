'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Plus } from 'lucide-react';

export default function ArtisanProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserId(user.id);
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('seller_id', user.id)
        .order('created_at', { ascending: false });
      if (data) {
        setProducts(data);
      }
    }
    setLoading(false);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-earth">My Products</h2>
        <button 
          onClick={() => {
            setEditingProduct(null);
            setShowAddForm(!showAddForm);
          }}
          className="flex items-center space-x-2 bg-terracotta text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors"
        >
          <Plus size={18} />
          <span>{showAddForm && !editingProduct ? 'Cancel' : 'Add Product'}</span>
        </button>
      </div>

      {(showAddForm || editingProduct) && (
        <ProductForm 
          userId={userId} 
          initialProduct={editingProduct}
          supabase={supabase} 
          onSuccess={() => {
            setShowAddForm(false);
            setEditingProduct(null);
            loadProducts();
          }} 
          onCancel={() => {
            setShowAddForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {loading ? (
        <div className="text-clay">Loading products...</div>
      ) : products.length === 0 && !showAddForm && !editingProduct ? (
        <div className="text-center py-12 border-2 border-dashed border-sand rounded-lg">
          <p className="text-clay mb-2">You haven't added any products yet.</p>
          <p className="text-sm text-sand font-medium">Click "Add Product" to list your first item!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {products.map((product) => (
            <div key={product.id} className="border border-sand rounded-md overflow-hidden bg-white shadow-sm flex flex-col">
              <div className="aspect-square bg-sand/30 relative">
                {product.image_urls && product.image_urls[0] ? (
                  <img 
                    src={product.image_urls[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-clay">No Image</div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-earth line-clamp-1">{product.name}</h3>
                <p className="text-terracotta font-semibold mt-1">₹{product.price.toFixed(2)}</p>
                <div className="mt-auto pt-4 flex justify-between items-center text-sm text-clay">
                  <span>Stock: {product.count_in_stock}</span>
                  <button 
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProduct(product);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-earth hover:text-terracotta hover:underline font-semibold"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductForm({ userId, initialProduct, supabase, onSuccess, onCancel }: { userId: string | null, initialProduct: any, supabase: any, onSuccess: () => void, onCancel: () => void }) {
  const [formData, setFormData] = useState({
    name: initialProduct?.name || '',
    description: initialProduct?.description || '',
    price: initialProduct?.price?.toString() || '',
    category: initialProduct?.category || '',
    count_in_stock: initialProduct?.count_in_stock?.toString() || '1',
    imageUrl: (initialProduct?.image_urls && initialProduct.image_urls[0]) || ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!initialProduct;

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      // Create a local preview
      setPreviewUrl(URL.createObjectURL(file));
      // Clear out the old remote URL if they upload a new file
      setFormData({ ...formData, imageUrl: '' });
    }
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}-${Math.random()}.${fileExt}`;
    const filePath = `products/${fileName}`;

    const formDataObj = new FormData();
    formDataObj.append('file', file);
    formDataObj.append('filePath', filePath);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formDataObj,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Image upload failed: ${errorData.error}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setSaving(true);
    setError('');

    try {
      let finalImageUrl = formData.imageUrl;

      // If a new file was selected, upload it first
      if (selectedFile) {
        finalImageUrl = await uploadImage(selectedFile);
      }

      const payload = {
        seller_id: userId,
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        count_in_stock: parseInt(formData.count_in_stock),
        image_urls: finalImageUrl ? [finalImageUrl] : []
      };

      let resultError = null;

      if (isEditing) {
        const { error } = await supabase.from('products').update(payload).eq('id', initialProduct.id);
        resultError = error;
      } else {
        const { error } = await supabase.from('products').insert(payload);
        resultError = error;
      }

      if (resultError) {
        setError(resultError.message);
        setSaving(false);
      } else {
        setSaving(false);
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message);
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initialProduct || !confirm('Are you sure you want to delete this product?')) return;
    setDeleting(true);
    const { error } = await supabase.from('products').delete().eq('id', initialProduct.id);
    if (error) {
      setError(error.message);
      setDeleting(false);
    } else {
      onSuccess();
    }
  };

  return (
    <div className="bg-sand/10 border border-sand p-6 rounded-lg mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-earth">{isEditing ? 'Edit Creation' : 'List a New Creation'}</h3>
        <button onClick={onCancel} className="text-clay hover:text-earth text-sm font-medium">Close</button>
      </div>
      
      {error && <div className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Product Name</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-clay rounded-md focus:ring-terracotta outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Category</label>
            <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border border-clay rounded-md focus:ring-terracotta outline-none">
              <option value="">Select a category</option>
              <option value="Pottery">Pottery & Ceramics</option>
              <option value="Jewelry">Handmade Jewelry</option>
              <option value="Textiles">Textiles & Weaving</option>
              <option value="Woodwork">Woodwork</option>
              <option value="Art">Wall Art & Prints</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Price (₹)</label>
            <input required type="number" min="1" step="1" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-3 py-2 border border-clay rounded-md focus:ring-terracotta outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Stock Quantity</label>
            <input required type="number" min="1" value={formData.count_in_stock} onChange={e => setFormData({...formData, count_in_stock: e.target.value})} className="w-full px-3 py-2 border border-clay rounded-md focus:ring-terracotta outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-earth mb-1">Description</label>
          <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border border-clay rounded-md focus:ring-terracotta outline-none resize-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-earth mb-1">Product Image</label>
          <p className="text-xs text-clay mb-2">Upload a high-quality image from your computer.</p>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            className="w-full px-3 py-2 border border-clay bg-white rounded-md focus:ring-terracotta outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-sand/30 file:text-earth hover:file:bg-sand/50" 
          />
          
          {(previewUrl || formData.imageUrl) && (
            <div className="mt-4 aspect-video w-48 bg-sand/30 rounded-md overflow-hidden relative">
              <img 
                src={previewUrl || formData.imageUrl} 
                alt="Preview" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop';
                }}
              />
            </div>
          )}
        </div>

        <div className="pt-4 flex justify-between items-center border-t border-sand">
          <button type="submit" disabled={saving || deleting} className="bg-earth text-beige px-6 py-2 rounded-md font-semibold hover:bg-clay transition-colors disabled:opacity-50 flex items-center gap-2">
            {saving ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Processing...
              </>
            ) : (isEditing ? 'Update Product' : 'List Product')}
          </button>
          
          {isEditing && (
            <button 
              type="button" 
              onClick={handleDelete}
              disabled={saving || deleting} 
              className="text-red-600 font-semibold hover:underline px-4 py-2 disabled:opacity-50"
            >
              {deleting ? 'Deleting...' : 'Delete Product'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
