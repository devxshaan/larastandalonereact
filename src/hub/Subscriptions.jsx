import { useApiData } from '../hooks/useApiData';
import { getSubscriptions } from '../api/dashboard';

export default function Subscriptions() {
  const { data, loading, error } = useApiData(() => getSubscriptions(), []);

  if (loading) return <SubscriptionsSkeleton />;
  if (error) return <div className="p-12 text-center text-red-500 font-bold">{error}</div>;

  return (
    // Container background light/dark adapt karega
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-slate-950 dark:text-white">Subscriptions</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your active plans and billing cycles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.length > 0 ? (
            data.map((sub) => (
              // Card background adapts: White for light, dark-slate for dark
              <div key={sub.subscription_key} className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-none hover:border-blue-500 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">{sub.plan_name}</h3>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest mt-1">Active Subscription</p>
                    </div>
                    <StatusBadge status={sub.status} />
                  </div>

                  <div className="mb-8">
                    <span className="text-5xl font-black text-slate-900 dark:text-white">{sub.currency} {sub.price}</span>
                    <span className="text-slate-400 font-bold ml-1">/ mo</span>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Started</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">{sub.starts_at ? new Date(sub.starts_at).toLocaleDateString() : '—'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Renewal</span>
                      <span className="font-bold text-slate-900 dark:text-white">{sub.ends_at ? new Date(sub.ends_at).toLocaleDateString() : '—'}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 py-4 bg-slate-900 dark:bg-indigo-600 text-white font-black rounded-2xl hover:bg-blue-600 transition-colors">
                  Manage Plan
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-3 bg-white dark:bg-[#1e293b] p-12 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-center text-slate-400 font-black">
              No active subscriptions found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  // Colors define karte waqt light/dark dono ke liye classes
  const colors = {
    active: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900',
    trial: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900',
    paused: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900',
    cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900',
    expired: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700',
    past_due: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-900',
  };

  return (
    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${colors[status] || 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
      {status.replace('_', ' ')}
    </span>
  );
}

function SubscriptionsSkeleton() {
  return (
    <div className="p-8 max-w-7xl mx-auto animate-pulse space-y-8">
      <div className="h-10 w-64 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-80 bg-slate-100 dark:bg-slate-800 rounded-3xl"></div>
        ))}
      </div>
    </div>
  );
}