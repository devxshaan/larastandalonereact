import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '',
    password: '', password_confirmation: '', phone: '', gender: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData);
      navigate('/portal');
    } catch (err) {
      const errors = err.response?.data?.errors;
      setError(errors ? Object.values(errors)[0]?.[0] : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden grid md:grid-cols-5">

        {/* Left visual panel */}
        <div className="hidden md:flex md:col-span-2 flex-col justify-between bg-slate-900 p-10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-8">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-4">
              Join hundreds of<br />growing businesses.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Create your account and start managing subscriptions, growth and tools — all in one place.
            </p>
          </div>

          <div className="relative z-10 flex gap-8 text-slate-300 text-sm">
            <div>
              <span className="block text-2xl font-bold text-white">500+</span>
              Businesses
            </div>
            <div>
              <span className="block text-2xl font-bold text-white">99.9%</span>
              Uptime
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="md:col-span-3 p-10 md:p-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Create your account</h1>
          <p className="text-slate-500 mb-8">Get started in just a minute</p>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField label="First Name" name="first_name" value={formData.first_name} onChange={handleChange} />
            <InputField label="Last Name" name="last_name" value={formData.last_name} onChange={handleChange} />

            <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} />

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:border-slate-500 focus:ring-4 focus:ring-slate-100 outline-none transition-all text-slate-700"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <InputField label="Password" name="password" type="password" value={formData.password} onChange={handleChange} />
            <InputField label="Confirm Password" name="password_confirmation" type="password" value={formData.password_confirmation} onChange={handleChange} />

            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-base py-3.5 rounded-xl transition-colors shadow-lg shadow-slate-900/10 mt-2"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-slate-900 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, name, type = 'text', value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:border-slate-500 focus:ring-4 focus:ring-slate-100 outline-none transition-all placeholder:text-slate-400"
      />
    </div>
  );
}