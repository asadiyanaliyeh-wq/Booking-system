// src/pages/MyBookings.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/my');
        setBookings(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || 'خطا در بارگذاری رزروهای شما');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('آیا از لغو این رزرو مطمئن هستید؟ این عملیات قابل بازگشت نیست.')) return;

    try {
      const res = await api.put(`/bookings/${bookingId}/cancel`);
      toast.success(res.data.message || 'رزرو با موفقیت لغو شد');

      setBookings((prev) =>
        prev.map((b) =>
          b._id === bookingId ? { ...b, status: 'cancelled' } : b
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در لغو رزرو');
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
          در حال بارگذاری رزروها...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              رزروهای من
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              مدیریت رزروهای فعال و گذشته خود
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium rounded-xl shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 transition-all duration-300 transform hover:-translate-y-1"
          >
            رزرو جدید
            <span className="mr-2">→</span>
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-gray-900/60 backdrop-blur-xl border border-cyan-900/40 rounded-2xl p-12 text-center shadow-2xl shadow-cyan-950/20">
            <div className="text-6xl mb-6 text-cyan-500/50">📅</div>
            <h3 className="text-2xl font-bold text-white mb-4">هنوز رزرو ندارید</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              خدمات مورد علاقه‌تون رو پیدا کنید و همین حالا رزرو کنید!
            </p>
            <Link
              to="/services"
              className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-medium shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 transition-all duration-300 transform hover:-translate-y-1"
            >
              مشاهده خدمات
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-gray-900/60 backdrop-blur-xl border border-cyan-900/40 rounded-2xl p-6 md:p-8 shadow-xl shadow-cyan-950/20 hover:border-cyan-700/60 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {booking.service?.title || 'سرویس رزروشده'}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                      <div>
                        <p className="text-gray-500 text-sm">تاریخ</p>
                        <p className="font-medium">
                          {new Date(booking.date).toLocaleDateString('fa-IR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500 text-sm">زمان</p>
                        <p className="font-medium">
                          {booking.startTime} – {booking.endTime}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500 text-sm">وضعیت</p>
                        <span
                          className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mt-1 ${
                            booking.status === 'confirmed'
                              ? 'bg-green-900/50 text-green-300 border border-green-700/40'
                              : booking.status === 'pending'
                              ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-700/40'
                              : 'bg-red-900/50 text-red-300 border border-red-700/40'
                          }`}
                        >
                          {booking.status === 'pending'
                            ? 'در انتظار تأیید'
                            : booking.status === 'confirmed'
                            ? 'تأیید شده'
                            : 'لغو شده'}
                        </span>
                      </div>

                      {booking.notes && (
                        <div className="col-span-2">
                          <p className="text-gray-500 text-sm">یادداشت شما</p>
                          <p className="text-gray-300 mt-1 italic">"{booking.notes}"</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {booking.status !== 'cancelled' && booking.status !== 'cancelled' && (
                    <div className="flex-shrink-0 self-start md:self-center">
                      <button
                        onClick={() => handleCancel(booking._id)}
                        className="px-7 py-3 bg-gradient-to-r from-red-700/80 to-red-900/80 hover:from-red-600 hover:to-red-800 text-white font-medium rounded-xl border border-red-600/40 hover:border-red-500/60 transition-all duration-300 shadow-lg shadow-red-950/30 hover:shadow-red-900/50 transform hover:-translate-y-1 active:scale-[0.98]"
                      >
                        لغو رزرو
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}