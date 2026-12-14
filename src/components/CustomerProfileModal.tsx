import React, { useState } from 'react';
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  LogOut,
  Save,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Receipt
} from 'lucide-react';
import { UserProfile, PaymentTransaction } from '../types';

interface CustomerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: UserProfile;
  user?: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onLogout?: () => void;
  transactions?: PaymentTransaction[];
}

export const CustomerProfileModal: React.FC<CustomerProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser: userProp,
  user,
  onUpdateProfile,
  onLogout,
  transactions = [],
}) => {
  const activeUser = userProp || user;
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'payments'>('profile');

  // Profile Form state
  const [name, setName] = useState(activeUser?.name || '');
  const [phone, setPhone] = useState(activeUser?.phone || '');
  const [email, setEmail] = useState(activeUser?.email || '');
  const [city, setCity] = useState(activeUser?.city || 'Ludhiana');
  const [address, setAddress] = useState(activeUser?.address || '');
  const [avatar, setAvatar] = useState(activeUser?.avatar || '');

  // Keep state updated if activeUser changes
  React.useEffect(() => {
    if (activeUser) {
      setName(activeUser?.name || '');
      setPhone(activeUser?.phone || '');
      setEmail(activeUser?.email || '');
      setCity(activeUser?.city || 'Ludhiana');
      setAddress(activeUser?.address || '');
      setAvatar(activeUser?.avatar || '');
    }
  }, [activeUser]);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  if (!isOpen) return null;

  const userTransactions = transactions.filter((t) => t.userId === activeUser?.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      avatar: avatar.trim() || activeUser?.avatar,
    });
    setFeedback({ type: 'success', message: 'Profile updated successfully!' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setFeedback({ type: 'error', message: 'New password must be at least 6 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: 'error', message: 'New password and confirmation do not match.' });
      return;
    }

    onUpdateProfile({ password: newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setFeedback({ type: 'success', message: 'Password changed successfully!' });
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto">
        {/* Header */}
        <div className="bg-[#002f34] text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <img
              src={avatar || activeUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={activeUser?.name || 'Customer'}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#23e5db]"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-white">{activeUser?.name || 'Customer'}</h2>
                <span className="bg-[#23e5db] text-[#002f34] text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Customer Profile
                </span>
              </div>
              <p className="text-xs text-teal-200 mt-0.5">
                {activeUser?.email || ''} • {activeUser?.phone || ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onLogout?.();
                onClose();
              }}
              className="py-1.5 px-3 bg-rose-500/20 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-500/40 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab selector */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-6 shrink-0">
          <button
            onClick={() => {
              setActiveTab('profile');
              setFeedback(null);
            }}
            className={`py-3 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('password');
              setFeedback(null);
            }}
            className={`py-3 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'password'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Change Password</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('payments');
              setFeedback(null);
            }}
            className={`py-3 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'payments'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Payment Invoices ({userTransactions.length})</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {feedback && (
            <div
              className={`p-3.5 rounded-2xl mb-4 text-xs font-semibold flex items-center gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City / Region</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Street Address</label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, building, sector..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Avatar Image URL</label>
                <input
                  type="url"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-[#23e5db]" />
                  <span>Save Profile Details</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'password' && (
            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md mx-auto">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-800 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Keep your customer account secure by choosing a strong password with letters, numbers, and symbols.</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder="Enter minimum 6 characters"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Re-enter new password"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-[#23e5db]" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-3">
              {userTransactions.length === 0 ? (
                <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                  <Receipt className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="font-semibold text-sm">No transaction invoices yet</p>
                  <p className="text-xs text-gray-400 mt-1">
                    When you purchase ad promotions or boosts, official tax invoices will appear here.
                  </p>
                </div>
              ) : (
                userTransactions.map((tx) => (
                  <div key={tx.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#002f34]">{tx.invoiceNumber}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                          {tx.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-gray-800 mt-1">
                        {tx.purpose === 'subscription_upgrade' ? tx.planName : tx.listingTitle || 'Ad Boost'}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {tx.timestamp} • Via {tx.gateway}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-black text-[#002f34]">₹{tx.amount.toLocaleString('en-IN')}</p>
                      <span className="text-[10px] text-gray-400 font-mono">{tx.transactionReference || tx.id}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
