import { useState, useEffect } from 'react';
import { getProfile } from '../api/auth';

export function Avatar({ user, className = "w-10 h-10" }) {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Agar prop mein user aa raha hai, to API call skip kar sakte ho
    if (user?.avatar_url) {
      setAvatarUrl(user.avatar_url);
      setLoading(false);
    } else {
      getProfile()
        .then((data) => {
          setAvatarUrl(data.avatar_url);
        })
        .catch(() => setAvatarUrl(null))
        .finally(() => setLoading(false));
    }
  }, [user]);

  // Loading skeleton state
  if (loading) {
    return (
      <div className={`rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse ${className}`} />
    );
  }

  // Image rendering logic
  const getSource = () => {
    if (!avatarUrl) return `https://ui-avatars.com/api/?name=U`;
    return avatarUrl.startsWith('http') ? avatarUrl : `http://localhost:8000${avatarUrl}`;
  };

  return (
    <img 
      src={getSource()} 
      className={`rounded-full object-cover ${className}`} 
      alt="User Avatar"
      onError={(e) => {
        e.target.onerror = null; // Infinite loop bachane ke liye
        e.target.src = 'https://ui-avatars.com/api/?name=U';
      }} 
    />
  );
}