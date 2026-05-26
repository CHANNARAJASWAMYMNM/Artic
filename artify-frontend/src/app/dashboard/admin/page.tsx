'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Shield, ShieldAlert, User, Trash2 } from 'lucide-react';
import { updateUserRole, deleteUserAccount } from '@/app/actions/admin';

export default function AdminUserManagement() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState('');

  const supabase = createClient();

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    const { data, error } = await supabase
      .from('artisans')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (data) setUsers(data);
    if (error) setError(error.message);
    setLoading(false);
  }

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (!confirm(`Are you sure you want to change this user's role to ${newRole}?`)) return;
    
    setActionLoading(userId);
    setError('');

    // Call the secure Server Action
    const result = await updateUserRole(userId, newRole);

    if (!result.success) {
      setError(`Failed to update user: ${result.error}`);
    } else {
      await loadUsers();
    }
    
    setActionLoading(null);
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm(`CRITICAL WARNING: Are you absolutely sure you want to permanently delete this user? This action cannot be undone and will delete all their data.`)) return;
    
    setActionLoading(userId);
    setError('');

    // Call the secure Server Action
    const result = await deleteUserAccount(userId);

    if (!result.success) {
      setError(`Failed to delete user: ${result.error}`);
    } else {
      await loadUsers();
    }
    
    setActionLoading(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-earth mb-6">User Management</h2>
      
      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6 border border-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-clay">Loading users...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sand/30 text-earth text-sm uppercase tracking-wider">
                <th className="px-4 py-3 rounded-tl-md">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 rounded-tr-md">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-sand/10 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-earth font-bold shrink-0">
                        {u.full_name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <span className="font-semibold text-earth">{u.full_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-clay">{u.email}</td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit space-x-1 ${
                      u.role === 'Admin' ? 'bg-red-100 text-red-800' :
                      u.role === 'Seller' ? 'bg-earth text-sand' :
                      'bg-sand text-earth'
                    }`}>
                      {u.role === 'Admin' && <ShieldAlert size={12} />}
                      {u.role === 'Seller' && <Shield size={12} />}
                      {u.role === 'Customer' && <User size={12} />}
                      <span>{u.role}</span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {actionLoading === u.id ? (
                      <span className="text-clay">Processing...</span>
                    ) : (
                      <div className="flex flex-wrap gap-3 items-center">
                        {u.role !== 'Admin' && (
                          <button 
                            onClick={() => handleRoleChange(u.id, 'Admin')}
                            className="text-earth hover:text-terracotta hover:underline font-semibold"
                          >
                            Make Admin
                          </button>
                        )}
                        {u.role === 'Admin' && (
                          <button 
                            onClick={() => handleRoleChange(u.id, 'Customer')}
                            className="text-clay hover:text-earth hover:underline font-medium"
                          >
                            Demote
                          </button>
                        )}
                        
                        {/* Delete Button */}
                        <div className="w-px h-4 bg-sand mx-1 hidden sm:block"></div>
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="text-red-500 hover:text-red-700 hover:underline font-medium flex items-center space-x-1"
                          title="Permanently Delete User"
                        >
                          <Trash2 size={16} />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
