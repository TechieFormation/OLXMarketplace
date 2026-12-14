import React, { useState } from 'react';
import {
  FileCheck,
  ShieldCheck,
  XCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  Filter,
  User,
  Store,
  Phone,
  Mail,
  AlertTriangle
} from 'lucide-react';
import { UserProfile, KYCDocument } from '../../types';

interface AdminKycManagerProps {
  users: UserProfile[];
  onUpdateUser: (id: string, partial: Partial<UserProfile>) => Promise<void>;
}

export const AdminKycManager: React.FC<AdminKycManagerProps> = ({
  users,
  onUpdateUser,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [rejectingUserId, setRejectingUserId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const sellers = users.filter((u) => u && (u.role === 'seller' || u.kyc));

  const filtered = sellers.filter((seller) => {
    if (!seller) return false;
    const kyc = seller.kyc;
    const sellerName = seller.name || '';
    const sellerBusiness = seller.businessName || '';
    const sellerPhone = seller.phone || '';
    const docNumber = kyc?.documentNumber || '';
    const q = searchTerm.toLowerCase();

    const matchesSearch =
      sellerName.toLowerCase().includes(q) ||
      sellerBusiness.toLowerCase().includes(q) ||
      docNumber.toLowerCase().includes(q) ||
      sellerPhone.includes(q);

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'pending'
        ? kyc?.status === 'pending'
        : statusFilter === 'approved'
        ? kyc?.status === 'approved'
        : kyc?.status === 'rejected';

    return matchesSearch && matchesStatus;
  });

  const handleApproveKyc = async (user?: UserProfile) => {
    if (!user || !user.kyc || !user.id) return;
    const updatedKyc: KYCDocument = {
      ...user.kyc,
      status: 'approved',
      verifiedAt: new Date().toISOString().split('T')[0],
      rejectionReason: undefined,
    };

    await onUpdateUser(user.id, {
      kyc: updatedKyc,
      phoneVerified: true,
    });
  };

  const handleConfirmReject = async () => {
    if (!rejectingUserId) return;
    const user = users.find((u) => u && u.id === rejectingUserId);
    if (!user || !user.kyc || !user.id) return;

    const updatedKyc: KYCDocument = {
      ...user.kyc,
      status: 'rejected',
      rejectionReason: rejectionReason.trim() || 'Document clarity issues or invalid registration number.',
    };

    await onUpdateUser(user.id, {
      kyc: updatedKyc,
    });

    setRejectingUserId(null);
    setRejectionReason('');
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#002f34]" />
            <span>Seller Onboarding & KYC Document Approvals ({sellers.length})</span>
          </h3>
          <p className="text-xs text-gray-500">
            Verify GSTIN, PAN cards, trade licenses, and business credentials submitted by merchants and machine dealers.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dealer, GST, phone..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-xs text-gray-700 font-semibold focus:outline-hidden focus:border-[#002f34]"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending Approval</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Rejection Modal */}
      {rejectingUserId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
              <AlertTriangle className="w-5 h-5" />
              <span>Reject KYC Verification</span>
            </div>
            <p className="text-xs text-gray-600">
              Provide a clear reason for rejecting this merchant's documents so they can re-upload corrections.
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. GST certificate mismatch with applicant name or expired trade license..."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-rose-500"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRejectingUserId(null)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KYC Seller Cards */}
      <div className="grid grid-cols-1 gap-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-gray-200 text-center text-gray-500">
            <FileCheck className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="font-bold text-sm">No KYC submissions found matching criteria</p>
          </div>
        ) : (
          filtered.map((seller) => {
            const kyc = seller.kyc;
            const status = kyc?.status || 'not_submitted';

            return (
              <div
                key={seller.id}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-2xs hover:border-gray-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <img
                    src={seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt={seller?.name || 'Seller'}
                    className="w-12 h-12 rounded-2xl object-cover shrink-0 border border-gray-200"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-black text-gray-900">{seller?.name || 'Seller'}</h4>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-900 border border-teal-200">
                        {(seller?.subscriptionTier || 'free').toUpperCase()} SELLER
                      </span>
                      <span
                        className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                          status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                        {status === 'pending' && <Clock className="w-3 h-3" />}
                        {status === 'rejected' && <XCircle className="w-3 h-3" />}
                        {status.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 flex items-center gap-3">
                      <span className="font-semibold text-gray-900">{seller.businessName || 'Merchant Store'}</span>
                      <span>• {seller.phone}</span>
                      <span>• {seller.email}</span>
                    </p>

                    {kyc ? (
                      <div className="mt-2 p-2.5 bg-gray-50 rounded-xl border border-gray-200/80 text-xs text-gray-700 flex flex-wrap items-center gap-3">
                        <span className="font-semibold text-[#002f34]">
                          {kyc.documentType.toUpperCase()}: <code className="font-mono">{kyc.documentNumber}</code>
                        </span>
                        <span>Title: {kyc.documentName}</span>
                        <span>Submitted: {kyc.submittedAt}</span>
                        {kyc.documentFileUrl && (
                          <a
                            href={kyc.documentFileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-700 hover:text-teal-900 font-bold inline-flex items-center gap-1 underline"
                          >
                            <ExternalLink className="w-3 h-3" /> View Doc
                          </a>
                        )}
                        {kyc.rejectionReason && (
                          <span className="text-rose-600 text-[11px] w-full font-medium">
                            Reason: {kyc.rejectionReason}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 italic">No legal KYC documents uploaded yet.</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  {kyc && kyc.status !== 'approved' && (
                    <button
                      onClick={() => handleApproveKyc(seller)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve KYC</span>
                    </button>
                  )}

                  {kyc && kyc.status !== 'rejected' && (
                    <button
                      onClick={() => {
                        setRejectingUserId(seller.id);
                        setRejectionReason('');
                      }}
                      className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-rose-200"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
