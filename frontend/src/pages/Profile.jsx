// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get('/users/profile')
      .then((res) => {
        setUser(res.data);
        setFormData({
          name: res.data.name || '',
          phone: res.data.phone || '',
          address: res.data.address || '',
        });
        setLoading(false);
      })
      .catch(() => {
        toast.error('خطا در دریافت اطلاعات پروفایل');
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await api.put('/users/profile', formData);
      setUser(res.data);
      toast.success('اطلاعات پروفایل با موفقیت بروزرسانی شد');
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ذخیره تغییرات');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl animate-pulse flex items-center gap-3">
          <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          در حال بارگذاری اطلاعات...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3 text-center">
          پروفایل کاربری
        </h1>
        <p className="text-gray-400 text-center mb-12 text-lg">
          مدیریت اطلاعات شخصی و تماس
        </p>

        <div className="bg-gray-900/60 backdrop-blur-xl border border-cyan-900/40 rounded-2xl shadow-2xl shadow-cyan-950/30 overflow-hidden">
          <div className="p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  نام و نام خانوادگی
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                  placeholder="نام کامل خود را وارد کنید"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  شماره موبایل
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0912xxxxxxx"
                  dir="ltr"
                  className="w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  آدرس
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                  placeholder="آدرس دقیق خود را برای هماهنگی بهتر وارد کنید..."
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className={`w-full py-4 px-6 rounded-xl text-white font-medium text-lg transition-all duration-300 transform
                  ${saving
                    ? 'bg-gray-800 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 hover:-translate-y-1 active:scale-[0.98]'}`}
              >
                {saving ? 'در حال ذخیره تغییرات...' : 'ذخیره تغییرات'}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-cyan-900/40">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
                <div>
                  <p className="text-gray-500 text-sm mb-1">ایمیل</p>
                  <p className="font-medium">{user?.email || '—'}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-1">نقش حساب</p>
                  <span
                    className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${
                      user?.role === 'admin'
                        ? 'bg-purple-900/50 text-purple-300 border border-purple-700/40'
                        : 'bg-cyan-900/50 text-cyan-300 border border-cyan-700/40'
                    }`}
                  >
                    {user?.role === 'admin' ? 'ادمین' : 'کاربر عادی'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}