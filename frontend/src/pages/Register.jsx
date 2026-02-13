// frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(name, email, password);
      toast.success('ثبت‌نام موفق! خوش آمدید 🎉');
      navigate('/services');
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'خطایی رخ داد. دوباره امتحان کنید.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* پس‌زمینه گرادیانت نئونی */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(34,211,238,0.12),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.10),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-gray-900/40 backdrop-blur-xl border border-cyan-900/40 rounded-2xl shadow-2xl shadow-cyan-950/30 p-8 md:p-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-10">
            ثبت‌نام
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                className="block w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="علی محمدی"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                ایمیل
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                رمز عبور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="block w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="حداقل ۶ کاراکتر"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-xl text-white font-medium text-lg
                         bg-gradient-to-r from-cyan-600 to-blue-600
                         hover:from-cyan-500 hover:to-blue-500
                         shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60
                         transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98]
                         ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'در حال ثبت‌نام...' : 'ایجاد حساب کاربری'}
            </button>
          </form>

          <p className="mt-8 text-center text-gray-400 text-sm">
            حساب کاربری دارید؟{' '}
            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200"
            >
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}