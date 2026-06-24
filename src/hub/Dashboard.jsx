import { useState, useEffect } from 'react';
import { getActiveSubscription, getOrders, getPayments, getSubscriptions } from '../api/dashboard';
import { CreditCard, Package, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState({ activePlan: null, orders: [], payments: [], subscriptions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getActiveSubscription(), getOrders(), getPayments(), getSubscriptions()])
      .then(([plan, orders, payments, subs]) => {
        setData({ activePlan: plan, orders, payments, subscriptions: subs });
      }).finally(() => setLoading(false));
  }, []);

  const totalPaid = data.payments.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-950 dark:text-white tracking-tight">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back, here's your business overview.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Active Plan" value={data.activePlan?.plan_name || 'No Plan'} icon={<CheckCircle2 />} bg="bg-blue-600" text="text-white" />
        <StatCard title="Total Orders" value={data.orders.length} icon={<Package />} />
        <StatCard title="Total Revenue" value={`₹${totalPaid.toLocaleString()}`} icon={<TrendingUp />} bg="bg-slate-900 dark:bg-slate-800" text="text-white" />
        <StatCard title="Subscriptions" value={data.subscriptions.length} icon={<CreditCard />} />
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock size={18} className="text-indigo-500"/> Recent Activity
          </h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-[#1e293b]">
            <tr className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.orders.length > 0 ? (
              data.orders.slice(0, 5).map(order => (
                <tr key={order.order_key} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="px-6 py-4 font-mono text-sm text-slate-700 dark:text-slate-300">#{order.order_key}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      order.status === 'completed' ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' : 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-900 dark:text-white font-bold text-right">₹{Number(order.total).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" className="py-10 text-center text-slate-400 dark:text-slate-600">No orders found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, bg = "bg-white dark:bg-[#1e293b]", text = "text-slate-900 dark:text-white" }) {
  return (
    <div className={`${bg} p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-600`}>
      <div className={`flex justify-between items-center mb-3 ${text === 'text-white' ? 'text-white/70' : 'text-slate-400'}`}>
        <p className="text-[10px] uppercase tracking-widest font-bold">{title}</p>
        {icon}
      </div>
      <p className={`text-2xl font-black ${text}`}>{value}</p>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-pulse">
      <div className="h-10 w-64 bg-slate-200 dark:bg-slate-800 rounded-xl" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
        ))}
      </div>
      <div className="bg-white dark:bg-[#1e293b] p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="h-6 w-48 bg-slate-200 dark:bg-slate-800 rounded-lg mb-6" />
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-slate-100 dark:bg-slate-700 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}