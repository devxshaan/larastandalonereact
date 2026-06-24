import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [checkingOut, setCheckingOut] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    apiClient.get('/plans')
      .then((res) => setPlans(res.data))
      .catch((err) => console.error("Error fetching plans:", err));
  }, []);

  const handleSubscribe = async (planKey) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setCheckingOut(planKey);
    try {
      const { data } = await apiClient.post(`/checkout/${planKey}`);
      if (data.checkout_url) window.location.href = data.checkout_url;
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setCheckingOut(null);
    }
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header — big, colorful */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Simple, transparent pricing
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Choose the plan that fits your team's growth. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Plans grid — sleek cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, index) => {
            const isFeatured = index === 1;
            return (
              <div
                key={plan.key}
                className={`relative bg-white p-8 rounded-2xl border transition-all ${
                  isFeatured
                    ? 'border-slate-900 shadow-xl md:-translate-y-2'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <h3 className="text-lg font-semibold text-slate-900 mb-1.5">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[2.5rem]">{plan.description}</p>

                <div className="flex items-baseline gap-1 mb-7">
                  <span className="text-3xl font-bold text-slate-900">
                    {plan.currency} {plan.price}
                  </span>
                  <span className="text-slate-400 text-sm">/{plan.billing_cycle}</span>
                </div>

                <button
                  onClick={() => handleSubscribe(plan.key)}
                  disabled={checkingOut === plan.key}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors disabled:opacity-60 ${
                    isFeatured
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-90 shadow-md'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {checkingOut === plan.key
                    ? 'Processing...'
                    : user ? 'Get Started' : 'Login to Subscribe'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}