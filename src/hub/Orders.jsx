import { useApiData } from '../hooks/useApiData';
import { getOrders } from '../api/dashboard';

export default function Orders() {
  const { data, loading, error } = useApiData(() => getOrders(), []);

  if (loading) return <OrdersSkeleton />;
  if (error) return <div className="p-12 text-center text-red-500 font-bold">{error}</div>;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-950 dark:text-white">Orders</h1>
        <p className="text-slate-500 dark:text-slate-400">A detailed history of your purchases.</p>
      </div>

      <div className="space-y-4">
        {data.length > 0 ? (
          data.map((order) => <OrderCard key={order.order_key} order={order} />)
        ) : (
          <div className="bg-white dark:bg-[#1e293b] p-12 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-center text-slate-400 dark:text-slate-500 font-black">
            No orders found yet.
          </div>
        )}
      </div>
    </div>
  );
}

function OrderCard({ order }) {
  const borderColors = {
    pending: 'border-l-yellow-400',
    confirmed: 'border-l-green-500',
    completed: 'border-l-blue-600',
    cancelled: 'border-l-red-500',
    failed: 'border-l-red-500',
  };

  return (
    <div className={`group bg-white dark:bg-[#1e293b] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-8 ${borderColors[order.status] || 'border-l-slate-300 dark:border-l-slate-600'} shadow-sm hover:shadow-lg dark:hover:shadow-none transition-all duration-300 flex items-center justify-between`}>
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
          <span className="font-black text-slate-400 dark:text-slate-500">#{order.order_key.slice(-3)}</span>
        </div>
        <div>
          <p className="font-black text-slate-900 dark:text-white text-lg">Order #{order.order_key}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-bold tracking-widest uppercase">
            {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="text-right hidden md:block">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest">Amount</p>
          <p className="font-black text-slate-900 dark:text-white text-lg">{order.currency} {order.total}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
    confirmed: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
    completed: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
    failed: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
  };

  return (
    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${colors[status] || 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'}`}>
      {status}
    </span>
  );
}

function OrdersSkeleton() {
  return (
    <div className="p-8 max-w-5xl mx-auto animate-pulse space-y-4">
      <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl mb-8"></div>
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-28 bg-slate-100 dark:bg-slate-800 rounded-2xl w-full"></div>
      ))}
    </div>
  );
}