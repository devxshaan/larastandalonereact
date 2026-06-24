import { useState } from 'react';
import { updatePassword } from '../api/auth'; // Yeh function API call karega

export default function PasswordUpdate() {
  const [pass, setPass] = useState({ current: '', new: '', confirm: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePassword(pass);
      setStatus('Password updated successfully!');
      setPass({ current: '', new: '', confirm: '' });
    } catch (err) {
      setStatus('Failed to update password. Check your current password.');
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mt-8">
      <h3 className="font-black text-slate-900 text-lg mb-6">Change Password</h3>
      {status && <p className="mb-4 text-sm font-bold text-blue-600">{status}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="password" placeholder="Current Password" className="w-full px-5 py-3 rounded-xl border border-slate-200" 
               onChange={(e) => setPass({...pass, current: e.target.value})} value={pass.current} />
        
        <div className="grid grid-cols-2 gap-4">
          <input type="password" placeholder="New Password" className="w-full px-5 py-3 rounded-xl border border-slate-200" 
                 onChange={(e) => setPass({...pass, new: e.target.value})} value={pass.new} />
          <input type="password" placeholder="Confirm New Password" className="w-full px-5 py-3 rounded-xl border border-slate-200" 
                 onChange={(e) => setPass({...pass, confirm: e.target.value})} value={pass.confirm} />
        </div>
        
        <button className="w-full py-3 bg-slate-900 text-white font-black rounded-xl hover:bg-slate-800">
          Update Password
        </button>
      </form>
    </div>
  );
}