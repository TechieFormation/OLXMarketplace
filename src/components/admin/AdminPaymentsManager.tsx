import React, { useState } from 'react';
import {
  Receipt,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
  Printer,
  Download,
  Eye,
  CreditCard,
  User,
  ArrowUpRight,
  TrendingUp,
  X
} from 'lucide-react';
import { PaymentTransaction } from '../../types';

interface AdminPaymentsManagerProps {
  transactions: PaymentTransaction[];
  onUpdateTransactionStatus: (id: string, status: 'success' | 'pending' | 'failed' | 'refunded') => Promise<void>;
}

export const AdminPaymentsManager: React.FC<AdminPaymentsManagerProps> = ({
  transactions,
  onUpdateTransactionStatus,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'success' | 'pending' | 'failed' | 'refunded'>('all');
  const [gatewayFilter, setGatewayFilter] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<PaymentTransaction | null>(null);

  const totalSuccess = transactions
    .filter((t) => t.status === 'success')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingAmount = transactions
    .filter((t) => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const filtered = transactions.filter((tx) => {
    const matchesSearch =
      tx.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.transactionReference && tx.transactionReference.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (tx.planName && tx.planName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' ? true : tx.status === statusFilter;
    const matchesGateway = gatewayFilter === 'all' ? true : tx.gateway === gatewayFilter;

    return matchesSearch && matchesStatus && matchesGateway;
  });

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Settled Platform Revenue</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            ₹{totalSuccess.toLocaleString('en-IN')}
          </div>
          <span className="text-xs text-gray-400">Total collected via active gateways</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pending Approvals</span>
          <div className="text-2xl font-black text-amber-600 mt-1">
            ₹{pendingAmount.toLocaleString('en-IN')}
          </div>
          <span className="text-xs text-gray-400">Offline NEFT / UPI awaiting verification</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Transactions</span>
          <div className="text-2xl font-black text-[#002f34] mt-1">
            {transactions.length}
          </div>
          <span className="text-xs text-gray-400">Invoices generated across all sellers</span>
        </div>
      </div>

      {/* Top Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#002f34]" />
            <span>Seller & Customer Payment Transactions ({transactions.length})</span>
          </h3>
          <p className="text-xs text-gray-500">
            Real-time ledger of subscription renewals, feature promotions, and gateway settlements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search invoice, dealer, ref..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-xs text-gray-700 font-semibold focus:outline-hidden focus:border-[#002f34]"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>

          <select
            value={gatewayFilter}
            onChange={(e) => setGatewayFilter(e.target.value)}
            className="bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-xs text-gray-700 font-semibold focus:outline-hidden focus:border-[#002f34]"
          >
            <option value="all">All Gateways</option>
            <option value="razorpay">Razorpay</option>
            <option value="stripe">Stripe</option>
            <option value="upi">UPI Direct</option>
            <option value="cashfree">Cashfree</option>
          </select>
        </div>
      </div>

      {/* Invoice Detail / Receipt Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-gray-200 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-black text-xl text-[#002f34]">OLX India</span>
                <span className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono font-bold text-gray-700">
                  {selectedTx.invoiceNumber}
                </span>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Transaction Status</span>
                <span
                  className={`font-black uppercase px-2 py-0.5 rounded-full text-[10px] ${
                    selectedTx.status === 'success'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedTx.status === 'pending'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {selectedTx.status}
                </span>
              </div>

              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Billed Merchant / User</span>
                <span className="font-bold text-gray-900">{selectedTx.userName}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Payment Gateway</span>
                <span className="font-bold text-gray-900 capitalize">{selectedTx.gateway}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Gateway Reference ID</span>
                <span className="font-mono text-gray-700">{selectedTx.transactionReference || selectedTx.id}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Date & Timestamp</span>
                <span className="text-gray-700">{selectedTx.timestamp}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Purchase Item</span>
                <span className="font-bold text-gray-900">
                  {selectedTx.purpose === 'subscription_upgrade'
                    ? `Subscription Tier: ${selectedTx.planName}`
                    : `Ad Featured Boost: ${selectedTx.listingTitle || 'Listing'}`}
                </span>
              </div>

              <div className="flex justify-between items-center pt-2 text-sm font-black text-[#002f34]">
                <span>Total Amount Paid</span>
                <span className="text-xl">₹{selectedTx.amount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Tax Invoice</span>
              </button>
              <button
                onClick={() => setSelectedTx(null)}
                className="px-5 py-2 bg-[#002f34] text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="p-3.5">Invoice #</th>
                <th className="p-3.5">Seller / Customer</th>
                <th className="p-3.5">Purpose</th>
                <th className="p-3.5">Gateway & Ref</th>
                <th className="p-3.5">Amount</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No transactions found matching filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-[#002f34]">
                      {tx.invoiceNumber}
                    </td>
                    <td className="p-3.5 font-semibold text-gray-900">
                      {tx.userName}
                    </td>
                    <td className="p-3.5 text-gray-700">
                      {tx.purpose === 'subscription_upgrade' ? tx.planName : tx.listingTitle || 'Ad Boost'}
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-gray-800 capitalize">{tx.gateway}</span>
                      <div className="text-[10px] text-gray-400 font-mono truncate max-w-[130px]">
                        {tx.transactionReference}
                      </div>
                    </td>
                    <td className="p-3.5 font-black text-[#002f34]">
                      ₹{tx.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="p-3.5">
                      <select
                        value={tx.status}
                        onChange={(e) => onUpdateTransactionStatus(tx.id, e.target.value as any)}
                        className={`text-[11px] font-bold rounded-lg px-2 py-1 border cursor-pointer ${
                          tx.status === 'success'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : tx.status === 'pending'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : tx.status === 'refunded'
                            ? 'bg-purple-50 text-purple-800 border-purple-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        <option value="success">Success</option>
                        <option value="pending">Pending</option>
                        <option value="refunded">Refunded</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        className="p-1.5 text-gray-500 hover:text-[#002f34] hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                        title="View Tax Invoice"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
