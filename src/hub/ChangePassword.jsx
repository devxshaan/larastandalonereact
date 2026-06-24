import { useState } from 'react';
import { updatePassword } from '../api/auth';
import { Lock, Loader2 } from 'lucide-react';

export default function ChangePassword() {
  const [pass, setPass] = useState({ current_password: '', password: '', password_confirmation: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await updatePassword(pass);
      setMessage('Password updated successfully!');
      setPass({ current_password: '', password: '', password_confirmation: '' });
    } catch (err) {
      setMessage('Failed to update password. Please check your current password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-950 dark:text-white">Security</h1>
        <p className="text-slate-500 dark:text-slate-400">Update your account password.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {message && (
          <div className={`p-4 rounded-xl font-bold text-sm ${message.includes('success') ? 'bg-green-50 dark:bg-green-900/30 text-green-700' : 'bg-red-50 dark:bg-red-900/30 text-red-700'}`}>
            {message}
          </div>
        )}

        <Input label="Current Password" type="password" value={pass.current_password} onChange={(e) => setPass({...pass, current_password: e.target.value})} />
        <Input label="New Password" type="password" value={pass.password} onChange={(e) => setPass({...pass, password: e.target.value})} />
        <Input label="Confirm New Password" type="password" value={pass.password_confirmation} onChange={(e) => setPass({...pass, password_confirmation: e.target.value})} />
        
        <button disabled={loading} className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all flex justify-center">
          {loading ? <Loader2 className="animate-spin" /> : 'Update Password'}
        </button>
      </form>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">{label}</label>
      <input type={type} value={value} onChange={onChange} required className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
    </div>
  );
}