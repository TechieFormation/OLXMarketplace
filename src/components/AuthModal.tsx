import React, { useState } from 'react';
import {
  X,
  Phone,
  Lock,
  Mail,
  User,
  Store,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
  KeyRound
} from 'lucide-react';
import { UserProfile, UserRole, KYCDocument } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  pendingActionName?: string | null;
  onSuccessLogin: (userData: Partial<UserProfile>) => void;
  users: UserProfile[];
  onOpenAdminLogin?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  pendingActionName,
  onSuccessLogin,
  users,
  onOpenAdminLogin,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('amit.customer@example.com');
  const [loginPassword, setLoginPassword] = useState('Customer@123!');
  const [showPassword, setShowPassword] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regBusinessName, setRegBusinessName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCity, setRegCity] = useState('Ludhiana');

  // Seller KYC Document state
  const [kycType, setKycType] = useState<KYCDocument['documentType']>('gst');
  const [kycNumber, setKycNumber] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanInput = loginIdentifier.trim().toLowerCase();
    // Look up in provided users
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === cleanInput ||
        u.phone.replace(/[\s\-\+]/g, '').includes(cleanInput.replace(/[\s\-\+]/g, ''))
    );

    if (matchedUser) {
      if (matchedUser.password && matchedUser.password !== loginPassword) {
        setErrorMessage('Incorrect password. Please verify and try again.');
        return;
      }
      onSuccessLogin({
        ...matchedUser,
        isLoggedIn: true,
      });
      onClose();
      return;
    }

    // Default fallback if demo input
    if (cleanInput.includes('seller') || selectedRole === 'seller') {
      const defaultSeller = users.find((u) => u.role === 'seller') || {
        id: 'user_seller_1',
        name: 'Vikram Electronics & Motors',
        email: 'vikram.seller@dealers.com',
        phone: '+91 98140 12345',
        role: 'seller' as UserRole,
        subscriptionTier: 'gold' as const,
        isLoggedIn: true,
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
      };
      onSuccessLogin(defaultSeller);
      onClose();
    } else {
      const defaultCust = users.find((u) => u.role === 'customer') || {
        id: 'user_customer_1',
        name: 'Amit Verma',
        email: 'amit.customer@example.com',
        phone: '+91 98765 43210',
        role: 'customer' as UserRole,
        subscriptionTier: 'free' as const,
        isLoggedIn: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      };
      onSuccessLogin(defaultCust);
      onClose();
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!regPassword || regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    let kycData: KYCDocument | undefined = undefined;
    if (selectedRole === 'seller' && kycNumber.trim()) {
      kycData = {
        documentType: kycType,
        documentNumber: kycNumber.trim().toUpperCase(),
        documentName: `${kycType.toUpperCase()} Certificate`,
        submittedAt: new Date().toISOString().split('T')[0],
        status: 'pending',
      };
    }

    const newUser: UserProfile = {
      id: `user_${Date.now()}`,
      name: regName.trim() || (selectedRole === 'seller' ? 'Registered Merchant' : 'Verified Buyer'),
      businessName: selectedRole === 'seller' ? regBusinessName.trim() || 'Trading Merchant' : undefined,
      email: regEmail.trim().toLowerCase(),
      phone: regPhone.startsWith('+91') ? regPhone.trim() : `+91 ${regPhone.trim()}`,
      password: regPassword,
      city: regCity.trim(),
      role: selectedRole,
      subscriptionTier: selectedRole === 'seller' ? 'gold' : 'free',
      isLoggedIn: true,
      phoneVerified: true,
      kyc: kycData,
      avatar:
        selectedRole === 'seller'
          ? 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80'
          : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onSuccessLogin(newUser);
    onClose();
  };

  const handleSelectRolePreset = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'seller') {
      setLoginIdentifier('vikram.seller@dealers.com');
      setLoginPassword('Seller@123!');
    } else {
      setLoginIdentifier('amit.customer@example.com');
      setLoginPassword('Customer@123!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto">
        {/* Header */}
        <div className="bg-[#002f34] text-white p-6 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-black text-2xl tracking-tighter text-[#23e5db]">OLX</span>
              <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-full font-bold text-teal-200">
                Member Access
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-teal-200 mt-2">
            {pendingActionName
              ? `Please sign in to ${pendingActionName.toLowerCase()}.`
              : 'Buy, sell, chat, and access verified dealer equipment.'}
          </p>

          {/* Tab buttons */}
          <div className="flex bg-black/25 p-1 rounded-xl mt-4">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setErrorMessage('');
              }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === 'login' ? 'bg-white text-[#002f34] shadow-xs' : 'text-teal-200 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log In</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setErrorMessage('');
              }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === 'register' ? 'bg-white text-[#002f34] shadow-xs' : 'text-teal-200 hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register / Onboarding</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          {/* Role selector buttons */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Select Account Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectRolePreset('customer')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  selectedRole === 'customer'
                    ? 'border-[#002f34] bg-teal-50/60 ring-2 ring-[#002f34]/15'
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    selectedRole === 'customer' ? 'bg-[#002f34] text-[#23e5db]' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Customer</div>
                  <div className="text-[10px] text-gray-500">Buyer & Ad Postings</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectRolePreset('seller')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  selectedRole === 'seller'
                    ? 'border-[#002f34] bg-teal-50/60 ring-2 ring-[#002f34]/15'
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    selectedRole === 'seller' ? 'bg-[#002f34] text-[#23e5db]' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-gray-900">Seller / Dealer</div>
                  <div className="text-[10px] text-gray-500">KYC & Inventory</div>
                </div>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 mb-4 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* LOGIN MODE */}
          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email or Phone Number</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    required
                    placeholder="name@example.com or phone"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="btn-login-submit"
                  type="submit"
                  className="w-full py-3 bg-[#002f34] hover:bg-[#00383f] text-[#23e5db] font-black text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Log In as {selectedRole === 'seller' ? 'Seller' : 'Customer'}</span>
                </button>
              </div>

              {/* Demo Credentials Helper Pill */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-[11px] text-gray-600">
                <p className="font-semibold text-gray-800 mb-1">Available Demo Accounts:</p>
                <p>
                  • Customer: <code className="text-[#002f34] font-bold">amit.customer@example.com</code> / <code className="text-gray-700">Customer@123!</code>
                </p>
                <p>
                  • Seller: <code className="text-[#002f34] font-bold">vikram.seller@dealers.com</code> / <code className="text-gray-700">Seller@123!</code>
                </p>
              </div>
            </form>
          ) : (
            /* REGISTER / ONBOARDING MODE */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  required
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              {selectedRole === 'seller' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Business / Trade Name</label>
                  <input
                    type="text"
                    value={regBusinessName}
                    onChange={(e) => setRegBusinessName(e.target.value)}
                    required
                    placeholder="e.g. Punjab Heavy Machinery & Motors"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    required
                    placeholder="98140 12345"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City / Region</label>
                  <input
                    type="text"
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    placeholder="Ludhiana"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                  placeholder="ramesh@dealer.in"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Create Password</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                  placeholder="Minimum 6 characters"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              {/* SELLER ONBOARDING KYC FIELDS */}
              {selectedRole === 'seller' && (
                <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <FileCheck className="w-4 h-4 text-amber-700" />
                    <span>Seller KYC Document Onboarding</span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Submit your legal document now. Super Admin will verify and award the Verified Seller badge.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-amber-900 mb-1">Document Type</label>
                      <select
                        value={kycType}
                        onChange={(e) => setKycType(e.target.value as any)}
                        className="w-full bg-white border border-amber-300 rounded-xl px-2.5 py-1.5 text-xs text-gray-900"
                      >
                        <option value="gst">GSTIN Certificate</option>
                        <option value="pan">PAN Card Number</option>
                        <option value="aadhaar">Aadhaar Card</option>
                        <option value="business_license">Trade License</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-amber-900 mb-1">Document / ID No.</label>
                      <input
                        type="text"
                        value={kycNumber}
                        onChange={(e) => setKycNumber(e.target.value)}
                        placeholder="e.g. 03AABC..."
                        className="w-full bg-white border border-amber-300 rounded-xl px-2.5 py-1.5 text-xs font-mono uppercase text-gray-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#002f34] hover:bg-[#00383f] text-[#23e5db] font-black text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    Complete {selectedRole === 'seller' ? 'Seller Onboarding' : 'Registration'}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Admin link */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdminLogin?.();
              }}
              className="text-xs text-gray-500 hover:text-[#002f34] font-semibold flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-gray-400" />
              <span>Platform Administrator? Authenticate via Super Admin Hub</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
