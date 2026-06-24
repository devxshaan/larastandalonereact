import { useApiData } from '../hooks/useApiData';
import { getInvoices } from '../api/dashboard';
import { Download, Eye, Loader2 } from 'lucide-react';

export default function Invoices() {
  const { data, loading, error } = useApiData(() => getInvoices(), []);

  if (loading) return <InvoicesSkeleton />;
  
  if (error) return <div className="p-12 text-center text-red-500 font-bold">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-in fade-in duration-500 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-950 dark:text-white tracking-tight">Invoices</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and download your billing history.</p>
      </div>

      <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-[#111827]">
            <tr className="text-slate-400 dark:text-slate-500 text-[11px] uppercase tracking-widest">
              <th className="px-8 py-4">Invoice #</th>
              <th className="px-8 py-4">Description</th>
              <th className="px-8 py-4">Date</th>
              <th className="px-8 py-4">Amount</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.length > 0 ? (
              data.map((inv) => (
                <tr key={inv.invoice_number} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="px-8 py-5 font-black text-slate-900 dark:text-white">#{inv.invoice_number}</td>
                  <td className="px-8 py-5 text-slate-600 dark:text-slate-300 font-medium">{inv.description}</td>
                  <td className="px-8 py-5 text-slate-500 dark:text-slate-400 text-sm">
                    {inv.issued_at ? new Date(inv.issued_at).toLocaleDateString('en-GB') : '—'}
                  </td>
                  <td className="px-8 py-5 font-bold text-slate-900 dark:text-white">{inv.currency} {inv.total}</td>
                  <td className="px-8 py-5">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="px-8 py-5 text-right">
                    {inv.download_url ? (
                      <div className="flex items-center justify-end gap-3">
                        <a href={inv.download_url} target="_blank" className="p-2 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition">
                          <Eye size={18} />
                        </a>
                        <a href={inv.download_url} download className="p-2 text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition">
                          <Download size={18} />
                        </a>
                      </div>
                    ) : <span className="text-slate-300 dark:text-slate-600">—</span>}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-20 text-center text-slate-400 dark:text-slate-600">No invoices found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InvoicesSkeleton() {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-pulse">
      <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl mb-8"></div>
      <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="h-12 bg-slate-50 dark:bg-[#111827] w-full border-b border-slate-100 dark:border-slate-800"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 border-b border-slate-100 dark:border-slate-800 w-full"></div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    draft: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
    issued: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900',
    void: 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900',
  };
  return <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${styles[status] || styles.draft}`}>{status}</span>;
}