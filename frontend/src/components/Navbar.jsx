// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth();

  if (loading) return null;

  return (
    <nav className="bg-gradient-to-b from-black/95 via-gray-950/90 to-black/85 backdrop-blur-xl border-b border-cyan-900/40 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-18">

          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => navigate('/')}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-400/40 transition-all duration-300">
              <span className="text-white font-bold text-xl">ر</span>
            </div>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
              رزرو آنلاین
            </span>
          </div>

          <div className="flex items-center gap-5 md:gap-7">

            <Link
              to="/services"
              className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium text-sm md:text-base relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              خدمات
            </Link>

            {user ? (
              <>
                <Link
                  to="/my-bookings"
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium text-sm md:text-base relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  رزروهای من
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    داشبورد
                  </Link>
                )}

                <Link
                  to="/profile"
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium text-sm md:text-base relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {user.name || 'پروفایل'}
                </Link>

                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="text-gray-300 hover:text-red-400 transition-all duration-200 font-medium px-4 py-1.5 rounded-lg border border-transparent hover:border-red-500/40 hover:bg-red-950/30 text-sm md:text-base"
                >
                  خروج
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium text-sm md:text-base"
                >
                  ورود
                </Link>

                <Link
                  to="/register"
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-5 py-2.5 rounded-lg font-medium shadow-lg shadow-cyan-900/30 hover:shadow-cyan-700/50 transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base"
                >
                  ثبت‌نام
                </Link>
              </div>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}