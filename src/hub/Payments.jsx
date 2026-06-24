import { useState } from 'react';
import { useApiData } from '../hooks/useApiData';
import { getPayments, requestRefund } from '../api/dashboard';

export default function Payments() {
  const { data, loading, error } = useApiData(() => getPayments(), []);
  const [refunding, setRefunding] = useState(null);
  const [refundedKeys, setRefundedKeys] = useState([]);

  const handleRefundRequest = async (paymentKey) => {
    if (!window.confirm('Are you sure you want to request a refund for this payment?')) return;
    setRefunding(paymentKey);
    try {
      await requestRefund(paymentKey);
      setRefundedKeys((prev) => [...prev, paymentKey]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit refund request.');
    } finally {
      setRefunding(null);
    }
  };

  if (loading) return <PaymentsSkeleton />;
  if (error) return <div className="p-12 text-center text-red-500 font-bold">{error}</div>;

  return (
    // Background adapts to theme
    <div className="p-4 md:p-8 max-w-6xl mx-auto min-h-screen bg-slate-50 dark:bg-[#0f172a] transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-950 dark:text-white">Payments</h1>
        <p className="text-slate-500 dark:text-slate-400">Track all your financial transactions and history.</p>
      </div>

      {/* Card: Dark/Light background adaptation */}
      <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 dark:bg-[#111827] text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black">
                <th className="px-8 py-6">Transaction ID</th>
                <th className="px-8 py-6">Method</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Amount</th>
                <th className="px-8 py-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.length > 0 ? (
                data.map((payment) => {
                  const canRefund = payment.status === 'completed' && payment.amount_refunded < payment.amount && !payment.has_pending_refund && !refundedKeys.includes(payment.payment_key);
                  const isRequested = payment.has_pending_refund || refundedKeys.includes(payment.payment_key);

                  return (
                    <tr key={payment.payment_key} className="hover:bg-blue-50/30 dark:hover:bg-slate-800/50 transition-colors group">
                      <td className="px-8 py-6">
                        <p className="font-black text-slate-800 dark:text-slate-200">#{payment.payment_key.slice(-8)}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{payment.paid_at ? new Date(payment.paid_at).toLocaleDateString() : '—'}</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                          {payment.gateway}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <StatusBadge status={payment.status} />
                      </td>
                      <td className="px-8 py-6 text-right">
                        <p className="font-black text-slate-900 dark:text-white text-base">{payment.currency} {payment.amount}</p>
                        {payment.amount_refunded > 0 && <p className="text-[10px] text-orange-600 dark:text-orange-400 font-black uppercase mt-1">- {payment.amount_refunded} Refunded</p>}
                      </td>
                      <td className="px-8 py-6 text-right">
                        {canRefund && (
                          <button onClick={() => handleRefundRequest(payment.payment_key)} disabled={refunding === payment.payment_key} className="px-4 py-2 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl text-xs font-black uppercase hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50">
                            {refunding === payment.payment_key ? 'Submitting...' : 'Request Refund'}
                          </button>
                        )}
                        {isRequested && !canRefund && <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-[10px] font-black uppercase">Refund Requested</span>}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr><td colSpan="5" className="py-20 text-center text-slate-400 dark:text-slate-600 font-bold">No payment history found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    completed: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    processing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    failed: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    refunded: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400',
    partial_refund: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400',
  };
  return <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${colors[status] || 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{status.replace('_', ' ')}</span>;
}

function PaymentsSkeleton() {
  return (
    <div className="p-8 max-w-6xl mx-auto animate-pulse space-y-8">
      <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
      <div className="h-96 w-full bg-slate-100 dark:bg-slate-800 rounded-3xl"></div>
    </div>
  );
}