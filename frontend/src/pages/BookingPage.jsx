// src/pages/BookingPage.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function BookingPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(true);

  // گرفتن اطلاعات سرویس
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/${serviceId}`);
        setService(res.data);
      } catch (err) {
        toast.error('سرویس یافت نشد');
        navigate('/services');
      }
    };
    fetchService();
  }, [serviceId, navigate]);

  // گرفتن همه تایم‌های آزاد آینده (یک بار موقع لود صفحه)
  useEffect(() => {
    const fetchAllSlots = async () => {
      setSlotsLoading(true);
      try {
        // فرض می‌کنیم endpoint جدید رو /all گذاشتیم
        const res = await api.get(`/bookings/timeslots/${serviceId}/all`);
        setTimeSlots(res.data || []);
      } catch (err) {
        toast.error('خطا در بارگذاری زمان‌های آزاد');
        setTimeSlots([]);
      } finally {
        setSlotsLoading(false);
      }
    };

    fetchAllSlots();
  }, [serviceId]);

  const handleBooking = async () => {
    if (!selectedSlot) {
      toast.error('لطفاً یک زمان انتخاب کنید');
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/bookings', {
        serviceId,
        timeSlotId: selectedSlot._id,
        notes,
      });

      toast.success('رزرو با موفقیت ثبت شد!');
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ثبت رزرو');
    } finally {
      setLoading(false);
    }
  };

  if (!service) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl animate-pulse flex items-center gap-3">
          <svg className="animate-spin h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          در حال بارگذاری...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-900/60 backdrop-blur-xl border border-cyan-900/40 rounded-2xl shadow-2xl shadow-cyan-950/30 overflow-hidden">
          <div className="p-8 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">
              {service.title}
            </h1>
            <p className="text-gray-400 mb-8 leading-relaxed">{service.description}</p>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* جزئیات سرویس */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6 border-b border-cyan-900/50 pb-3">
                  جزئیات سرویس
                </h2>
                <div className="space-y-4 text-gray-300">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">مدت زمان:</span>
                    <span className="font-medium">{service.duration} دقیقه</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">قیمت:</span>
                    <span className="text-2xl font-bold text-cyan-400">
                      {service.price?.toLocaleString() || '—'}
                      <span className="text-lg font-normal text-gray-400 mr-1.5">تومان</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* لیست تمام تایم‌های آزاد */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6 border-b border-cyan-900/50 pb-3">
                  زمان‌های آزاد موجود
                </h2>

                {slotsLoading ? (
                  <div className="text-cyan-400 text-center py-10 flex items-center justify-center gap-3">
                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    در حال بارگذاری زمان‌ها...
                  </div>
                ) : timeSlots.length === 0 ? (
                  <div className="bg-gray-950/50 border border-cyan-900/30 rounded-xl p-10 text-center">
                    <div className="text-6xl mb-6 text-cyan-600/40">🗓️</div>
                    <p className="text-gray-300 text-xl mb-4">در حال حاضر هیچ زمان آزادی وجود ندارد</p>
                    <p className="text-gray-500">
                      لطفاً بعداً مراجعه کنید یا با پشتیبانی تماس بگیرید.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {Object.entries(
                      timeSlots.reduce((acc, slot) => {
                        const dateKey = new Date(slot.date).toLocaleDateString('fa-IR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        });
                        if (!acc[dateKey]) acc[dateKey] = [];
                        acc[dateKey].push(slot);
                        return acc;
                      }, {})
                    ).map(([dateStr, slotsForDay]) => (
                      <div key={dateStr} className="space-y-3">
                        <h4 className="text-lg font-semibold text-cyan-300">{dateStr}</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {slotsForDay.map((slot) => (
                            <button
                              key={slot._id}
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-3.5 px-4 rounded-xl text-center font-medium transition-all duration-300 border shadow-sm
                                ${
                                  selectedSlot?._id === slot._id
                                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-700/50 scale-105'
                                    : 'border-cyan-900/50 text-gray-300 hover:bg-cyan-950/60 hover:border-cyan-600/70 hover:scale-102'
                                }`}
                            >
                              {slot.startTime} – {slot.endTime}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-cyan-900/40">
              <label className="block text-sm font-medium text-gray-300 mb-3">
                یادداشت (اختیاری)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                className="w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="هر توضیح، درخواست یا نکته خاصی دارید اینجا بنویسید..."
              />

              <button
                onClick={handleBooking}
                disabled={loading || !selectedSlot || slotsLoading}
                className={`mt-10 w-full py-5 px-8 rounded-xl text-white font-bold text-lg transition-all duration-300 transform
                  ${
                    loading || !selectedSlot || slotsLoading
                      ? 'bg-gray-800 cursor-not-allowed opacity-70'
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-2xl shadow-cyan-900/50 hover:shadow-cyan-700/70 hover:-translate-y-1 active:scale-[0.98]'
                  }`}
              >
                {loading
                  ? 'در حال ثبت رزرو...'
                  : slotsLoading
                  ? 'لطفاً صبر کنید...'
                  : 'تأیید و رزرو نهایی'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}