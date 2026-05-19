'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/auth-store';
import * as userService from '@/services/user.service';
import * as orderService from '@/services/order.service';
import { cn } from '@/lib/utils';
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPackage,
  FiClock,
  FiDollarSign,
  FiX,
  FiCamera,
} from 'react-icons/fi';

interface AddressForm {
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

const emptyAddress: AddressForm = {
  label: '',
  street: '',
  city: '',
  state: '',
  zip: '',
  country: '',
  phone: '',
};

export default function ProfilePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, updateUser } = useAuthStore();

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addressForm, setAddressForm] = useState<AddressForm>(emptyAddress);
  const [profileForm, setProfileForm] = useState({ name: '', avatar: '' });

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to view your profile');
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: orderService.getOrders,
    enabled: isAuthenticated,
  });

  const addAddressMutation = useMutation({
    mutationFn: (dto: AddressForm) => userService.addAddress(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Address added');
      setShowAddressForm(false);
      setAddressForm(emptyAddress);
    },
    onError: () => toast.error('Failed to add address'),
  });

  const updateAddressMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<AddressForm> }) =>
      userService.updateAddress(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Address updated');
      setEditingAddressId(null);
      setShowAddressForm(false);
      setAddressForm(emptyAddress);
    },
    onError: () => toast.error('Failed to update address'),
  });

  const deleteAddressMutation = useMutation({
    mutationFn: (id: string) => userService.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Address removed');
    },
    onError: () => toast.error('Failed to delete address'),
  });

  const updateProfileMutation = useMutation({
    mutationFn: (dto: { name: string; avatar?: string }) => userService.updateProfile(dto),
    onSuccess: (updatedUser) => {
      updateUser({ name: updatedUser.name, avatar: updatedUser.avatar });
      toast.success('Profile updated');
      setShowEditProfile(false);
    },
    onError: () => toast.error('Failed to update profile'),
  });

  if (!isAuthenticated || !user) return null;

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAddressId) {
      updateAddressMutation.mutate({ id: editingAddressId, dto: addressForm });
    } else {
      addAddressMutation.mutate(addressForm);
    }
  };

  const handleEditAddress = (address: typeof user.addresses[0]) => {
    setAddressForm({
      label: address.label ?? '',
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      phone: address.phone ?? '',
    });
    setEditingAddressId(address._id ?? null);
    setShowAddressForm(true);
  };

  const openEditProfile = () => {
    setProfileForm({ name: user.name, avatar: user.avatar || '' });
    setShowEditProfile(true);
  };

  const statusColors: Record<string, string> = {
    pending: 'text-soft-gold bg-soft-gold/10',
    processing: 'text-royal-blue bg-royal-blue/10',
    shipped: 'text-premium-purple bg-premium-purple/10',
    delivered: 'text-emerald bg-emerald/10',
    cancelled: 'text-error bg-error/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="bg-dark-card border border-white/5 rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="relative group">
            <div className="w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center text-3xl font-bold text-dark-primary">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-warm-white">{user.name}</h1>
              <span
                className={cn(
                  'text-xs font-medium px-3 py-0.5 rounded-full capitalize',
                  user.role === 'admin'
                    ? 'text-rose-gold bg-rose-gold/10'
                    : user.role === 'seller'
                    ? 'text-premium-purple bg-premium-purple/10'
                    : 'text-soft-gold bg-soft-gold/10'
                )}
              >
                {user.role}
              </span>
            </div>
            <p className="text-muted-gray flex items-center gap-1.5 mt-1">
              <FiMail className="w-4 h-4" />
              {user.email}
            </p>
          </div>

          <button
            onClick={openEditProfile}
            className="flex items-center gap-2 px-4 py-2 bg-dark-graphite border border-white/10 rounded-xl text-sm text-soft-gray hover:border-rose-gold/30 hover:text-warm-white transition-all"
          >
            <FiEdit2 className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-warm-white flex items-center gap-2">
              <FiMapPin className="w-5 h-5 text-rose-gold" />
              Addresses
            </h2>
            <button
              onClick={() => {
                setAddressForm(emptyAddress);
                setEditingAddressId(null);
                setShowAddressForm(true);
              }}
              className="flex items-center gap-1.5 text-sm text-rose-gold hover:text-soft-gold transition-colors"
            >
              <FiPlus className="w-4 h-4" />
              Add New
            </button>
          </div>

          <div className="space-y-3">
            {user.addresses.length === 0 ? (
              <div className="bg-dark-card border border-white/5 rounded-xl p-6 text-center">
                <FiMapPin className="w-8 h-8 text-muted-gray mx-auto mb-2" />
                <p className="text-muted-gray text-sm">No addresses yet</p>
              </div>
            ) : (
              user.addresses.map((addr) => (
                <div
                  key={addr._id}
                  className="bg-dark-card border border-white/5 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-rose-gold bg-rose-gold/10 px-2 py-0.5 rounded-full">
                          {addr.label}
                        </span>
                      </div>
                      <p className="text-sm text-soft-gray">
                        {addr.street}, {addr.city}, {addr.state} {addr.zip}
                      </p>
                      <p className="text-xs text-muted-gray mt-0.5">{addr.country}</p>
                      <p className="text-xs text-muted-gray mt-0.5">{addr.phone}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-3">
                      <button
                        onClick={() => handleEditAddress(addr)}
                        className="p-1.5 text-muted-gray hover:text-rose-gold transition-colors"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => addr._id && deleteAddressMutation.mutate(addr._id)}
                        className="p-1.5 text-muted-gray hover:text-error transition-colors"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-warm-white mb-4 flex items-center gap-2">
            <FiPackage className="w-5 h-5 text-rose-gold" />
            Recent Orders
          </h2>

          {ordersLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton h-20 rounded-xl" />
              ))}
            </div>
          ) : !orders || orders.length === 0 ? (
            <div className="bg-dark-card border border-white/5 rounded-xl p-6 text-center">
              <FiPackage className="w-8 h-8 text-muted-gray mx-auto mb-2" />
              <p className="text-muted-gray text-sm">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.orderId}
                  className="bg-dark-card border border-white/5 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-gray font-mono">
                          #{order.orderId.slice(-8)}
                        </span>
                        <span
                          className={cn(
                            'text-[10px] font-medium px-2 py-0.5 rounded-full capitalize',
                            statusColors[order.deliveryStatus]
                          )}
                        >
                          {order.deliveryStatus}
                        </span>
                      </div>
                      <p className="text-sm text-soft-gray truncate">
                        {order.items.map((i) => i.name).join(', ')}
                      </p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-gray">
                        <span className="flex items-center gap-1">
                          <FiDollarSign className="w-3 h-3" />
                          ${order.totalAmount.toFixed(2)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiClock className="w-3 h-3" />
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showAddressForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-dark-card border border-white/10 rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-semibold text-warm-white">
                  {editingAddressId ? 'Edit Address' : 'Add Address'}
                </h3>
                <button
                  onClick={() => { setShowAddressForm(false); setEditingAddressId(null); }}
                  className="p-1.5 text-muted-gray hover:text-warm-white transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-soft-gray mb-1">Label</label>
                  <input
                    value={addressForm.label}
                    onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                    placeholder="Home, Work, etc."
                    className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-soft-gray mb-1">Street</label>
                  <input
                    value={addressForm.street}
                    onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                    placeholder="123 Main St"
                    className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-soft-gray mb-1">City</label>
                    <input
                      value={addressForm.city}
                      onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                      placeholder="City"
                      className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-soft-gray mb-1">State</label>
                    <input
                      value={addressForm.state}
                      onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                      placeholder="State"
                      className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-soft-gray mb-1">ZIP Code</label>
                    <input
                      value={addressForm.zip}
                      onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })}
                      placeholder="12345"
                      className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-soft-gray mb-1">Country</label>
                    <input
                      value={addressForm.country}
                      onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                      placeholder="Country"
                      className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-soft-gray mb-1">Phone</label>
                  <input
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    placeholder="+1 123 456 7890"
                    className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => { setShowAddressForm(false); setEditingAddressId(null); }}
                    className="flex-1 py-2.5 border border-white/10 rounded-xl text-sm text-soft-gray hover:border-white/20 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 gradient-gold text-dark-primary font-semibold py-2.5 rounded-xl text-sm hover:shadow-glow-gold transition-all"
                  >
                    {editingAddressId ? 'Update' : 'Save'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showEditProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-dark-card border border-white/10 rounded-2xl p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-semibold text-warm-white">Edit Profile</h3>
                <button
                  onClick={() => setShowEditProfile(false)}
                  className="p-1.5 text-muted-gray hover:text-warm-white transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateProfileMutation.mutate(profileForm);
                }}
                className="space-y-4"
              >
                <div className="flex justify-center mb-4">
                  <div className="relative w-20 h-20 rounded-full bg-dark-graphite border-2 border-white/10 flex items-center justify-center overflow-hidden group cursor-pointer">
                    {profileForm.avatar ? (
                      <img src={profileForm.avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <FiUser className="w-7 h-7 text-muted-gray" />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiCamera className="w-5 h-5 text-warm-white" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-soft-gray mb-1">Name</label>
                  <input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-soft-gray mb-1">Avatar URL</label>
                  <input
                    value={profileForm.avatar}
                    onChange={(e) => setProfileForm({ ...profileForm, avatar: e.target.value })}
                    placeholder="https://example.com/avatar.jpg"
                    className="w-full bg-dark-graphite border border-white/10 rounded-lg px-3 py-2.5 text-sm text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEditProfile(false)}
                    className="flex-1 py-2.5 border border-white/10 rounded-xl text-sm text-soft-gray hover:border-white/20 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="flex-1 gradient-gold text-dark-primary font-semibold py-2.5 rounded-xl text-sm hover:shadow-glow-gold transition-all disabled:opacity-60"
                  >
                    {updateProfileMutation.isPending ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
