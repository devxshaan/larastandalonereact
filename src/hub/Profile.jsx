import { useState, useEffect, useRef } from 'react';
import { getProfile, updateProfile, uploadAvatar, updatePassword } from '../api/auth';
import { Camera, Lock, User, Shield, Loader2 } from 'lucide-react';

export default function Profile() {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone: '', gender: '', 
    dob: '', bio: '', city: '', address: '',
    is_phone_private: true, is_dob_private: true, is_address_private: true,
  });
  const [pass, setPass] = useState({ current_password: '', password: '', password_confirmation: '' });
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    getProfile().then((data) => {
      setFormData({ 
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone: data.phone || '',
        gender: data.gender || '',
        dob: data.dob?.substring(0, 10) || '',
        bio: data.bio || '',
        city: data.city || '',
        address: data.address || '',
        is_phone_private: data.is_phone_private ?? true,
        is_dob_private: data.is_dob_private ?? true,
        is_address_private: data.is_address_private ?? true,
      });
      setAvatarUrl(data.avatar_url);
    }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(formData);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { setMessage('Failed to update.'); }
    finally { setSaving(false); }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePassword(pass);
      setMessage('Password updated successfully!');
      setPass({ current_password: '', password: '', password_confirmation: '' });
    } catch (err) { setMessage('Failed to update password.'); }
  };

  if (loading) return <div className="p-8 animate-pulse bg-white dark:bg-slate-800 rounded-3xl h-96"></div>;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <h1 className="text-3xl font-black text-slate-950 dark:text-white mb-8">Account Settings</h1>
      {message && <div className="mb-6 p-4 rounded-2xl bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-bold text-sm">{message}</div>}

      <div className="space-y-8">
        {/* Avatar Section */}
        <div className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6">
          <div className="w-20 h-20">
             {avatarUrl ? <img src={avatarUrl} className="w-full h-full rounded-full object-cover border-4 border-slate-100 dark:border-slate-700" /> 
                       : <div className="w-full h-full rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-black text-2xl">{formData.first_name?.[0] || 'U'}</div>}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Profile Photo</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Update your avatar.</p>
            <button onClick={() => fileInputRef.current.click()} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition">Change Photo</button>
            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => uploadAvatar(e.target.files[0]).then(res => setAvatarUrl(res.avatar_url))} />
          </div>
        </div>

        {/* Personal Details */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="font-black text-slate-900 dark:text-white text-lg flex items-center gap-2"><User size={18} /> Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="First Name" value={formData.first_name} onChange={(e) => setFormData({...formData, first_name: e.target.value})} />
            <Input label="Last Name" value={formData.last_name} onChange={(e) => setFormData({...formData, last_name: e.target.value})} />
            <Input label="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <Input label="City" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
          </div>
          
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
             <PrivacyInput label="Phone" val={formData.phone} check={formData.is_phone_private} onChange={(e) => setFormData({...formData, phone: e.target.value})} onToggle={() => setFormData({...formData, is_phone_private: !formData.is_phone_private})} />
             <PrivacyInput label="Date of Birth" type="date" val={formData.dob} check={formData.is_dob_private} onChange={(e) => setFormData({...formData, dob: e.target.value})} onToggle={() => setFormData({...formData, is_dob_private: !formData.is_dob_private})} />
          </div>

          <button disabled={saving} className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all">
            {saving ? <Loader2 className="animate-spin mx-auto" /> : 'Save Profile'}
          </button>
        </form>

        {/* Security Section */}
        
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">{label}</label>
      <input type={type} value={value || ''} onChange={onChange} className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
    </div>
  );
}

function PrivacyInput({ label, val, check, onChange, onToggle, type = "text" }) {
  return (
    <div className="flex gap-4 items-end">
      <div className="flex-1">
        <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase mb-2">{label}</label>
        <input type={type} value={val || ''} onChange={onChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white" />
      </div>
      <button type="button" onClick={onToggle} className={`shrink-0 px-4 py-3 rounded-xl font-bold text-[10px] uppercase transition-colors ${check ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
        {check ? <Shield size={14} className="inline mr-1" /> : null} {check ? 'Private' : 'Public'}
      </button>
    </div>
  );
}