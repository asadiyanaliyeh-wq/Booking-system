// src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [loadingBookings, setLoadingBookings] = useState(true);
  const [loadingServices, setLoadingServices] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  const [newService, setNewService] = useState({
    title: '',
    description: '',
    duration: '',
    price: '',
  });

  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [newSlot, setNewSlot] = useState({
    date: '',
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    api
      .get('/bookings/all')
      .then((res) => {
        setBookings(res.data);
        setLoadingBookings(false);
      })
      .catch(() => {
        toast.error('خطا در دریافت رزروها');
        setLoadingBookings(false);
      });

    api
      .get('/services')
      .then((res) => {
        setServices(res.data);
        setLoadingServices(false);
      })
      .catch(() => {
        toast.error('خطا در دریافت خدمات');
        setLoadingServices(false);
      });

    api
      .get('/reviews/admin/all')
      .then((res) => {
        setReviews(res.data);
        setReviewsLoading(false);
      })
      .catch(() => {
        toast.error('خطا در دریافت نظرات');
        setReviewsLoading(false);
      });
  }, []);

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!newService.title || !newService.price || !newService.duration) {
      toast.error('عنوان، قیمت و مدت زمان اجباری هستند');
      return;
    }

    try {
      const res = await api.post('/services', {
        ...newService,
        duration: Number(newService.duration),
        price: Number(newService.price),
      });
      setServices([...services, res.data]);
      setNewService({ title: '', description: '', duration: '', price: '' });
      toast.success('سرویس با موفقیت اضافه شد');
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در افزودن سرویس');
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('آیا از حذف این سرویس مطمئن هستید؟')) return;

    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
      toast.success('سرویس حذف شد');
    } catch (err) {
      toast.error('خطا در حذف سرویس');
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      await api.put(`/bookings/${bookingId}/status`, { status: newStatus });
      setBookings(
        bookings.map((b) =>
          b._id === bookingId ? { ...b, status: newStatus } : b
        )
      );
      toast.success(`وضعیت رزرو به ${newStatus} تغییر یافت`);
    } catch (err) {
      toast.error('خطا در تغییر وضعیت رزرو');
    }
  };

  const approveReview = async (id) => {
    try {
      const res = await api.put(`/reviews/admin/${id}/approve`);
      setReviews(
        reviews.map((r) => (r._id === id ? { ...r, isApproved: true } : r))
      );
      toast.success('نظر تأیید شد و قابل نمایش است');
    } catch (err) {
      toast.error('خطا در تأیید نظر');
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm('آیا از حذف این نظر مطمئن هستید؟')) return;

    try {
      await api.delete(`/reviews/admin/${id}`);
      setReviews(reviews.filter((r) => r._id !== id));
      toast.success('نظر با موفقیت حذف شد');
    } catch (err) {
      toast.error('خطا در حذف نظر');
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    if (!selectedServiceId || !newSlot.date || !newSlot.startTime || !newSlot.endTime) {
      toast.error('همه فیلدها الزامی هستند');
      return;
    }

    try {
      await api.post('/bookings/timeslots/admin', {
        serviceId: selectedServiceId,
        slots: [{ ...newSlot }],
      });

      toast.success('اسلات زمانی با موفقیت اضافه شد');
      setNewSlot({ date: '', startTime: '', endTime: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ثبت اسلات زمانی');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 text-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-12 text-center tracking-tight">
          داشبورد مدیریت
        </h1>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6 border-b border-cyan-900/50 pb-3">رزروهای کاربران</h2>

          {loadingBookings ? (
            <div className="text-center py-12 text-cyan-400 animate-pulse">در حال بارگذاری رزروها...</div>
          ) : bookings.length === 0 ? (
            <p className="text-gray-500 text-center py-10">هنوز هیچ رزوروی ثبت نشده است</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-cyan-900/40 bg-gray-900/40 backdrop-blur-sm">
              <table className="min-w-full divide-y divide-cyan-900/30">
                <thead className="bg-gray-950/60">
                  <tr>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">کاربر</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">سرویس</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">تاریخ</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">زمان</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">وضعیت</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-900/20">
                  {bookings.map((b) => (
                    <tr key={b._id} className="hover:bg-cyan-950/20 transition-colors">
                      <td className="px-6 py-4">{b.user?.name || '—'}</td>
                      <td className="px-6 py-4">{b.service?.title || '—'}</td>
                      <td className="px-6 py-4">
                        {new Date(b.date).toLocaleDateString('fa-IR')}
                      </td>
                      <td className="px-6 py-4">
                        {b.startTime} – {b.endTime}
                      </td>
                      <td className="px-6 py-4 font-medium">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            b.status === 'pending'
                              ? 'bg-yellow-900/40 text-yellow-300'
                              : b.status === 'confirmed'
                              ? 'bg-green-900/40 text-green-300'
                              : 'bg-red-900/40 text-red-300'
                          }`}
                        >
                          {b.status === 'pending'
                            ? 'در انتظار'
                            : b.status === 'confirmed'
                            ? 'تأیید شده'
                            : 'لغو شده'}
                        </span>
                      </td>
                      <td className="px-6 py-4 space-x-4">
                        {b.status === 'pending' && (
                          <>
                            <button
                              onClick={() => updateBookingStatus(b._id, 'confirmed')}
                              className="text-green-400 hover:text-green-300 transition-colors"
                            >
                              تأیید
                            </button>
                            <button
                              onClick={() => updateBookingStatus(b._id, 'cancelled')}
                              className="text-red-400 hover:text-red-300 transition-colors"
                            >
                              لغو
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6 border-b border-cyan-900/50 pb-3">مدیریت خدمات</h2>

          <form onSubmit={handleAddService} className="mb-10 bg-gray-900/40 backdrop-blur-sm border border-cyan-900/40 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              <input
                type="text"
                placeholder="عنوان سرویس"
                value={newService.title}
                onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                className="bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                required
              />
              <input
                type="number"
                placeholder="قیمت (تومان)"
                value={newService.price}
                onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                className="bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                required
              />
              <input
                type="number"
                placeholder="مدت زمان (دقیقه)"
                value={newService.duration}
                onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                className="bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium rounded-xl px-6 py-4 shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 transition-all duration-300 transform hover:-translate-y-1"
              >
                افزودن سرویس جدید
              </button>
            </div>
            <textarea
              placeholder="توضیحات سرویس (اختیاری)"
              value={newService.description}
              onChange={(e) => setNewService({ ...newService, description: e.target.value })}
              className="w-full bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all min-h-[110px]"
            />
          </form>

          {loadingServices ? (
            <div className="text-center py-12 text-cyan-400 animate-pulse">در حال بارگذاری خدمات...</div>
          ) : services.length === 0 ? (
            <p className="text-gray-500 text-center py-10">هیچ خدماتی ثبت نشده است</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s._id}
                  className="bg-gray-900/50 border border-cyan-900/40 rounded-xl p-6 hover:border-cyan-700/60 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{s.title}</h3>
                      <p className="text-cyan-400 mt-1 text-lg">
                        {s.price.toLocaleString()} تومان
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteService(s._id)}
                      className="text-red-400 hover:text-red-300 transition-colors text-sm font-medium"
                    >
                      حذف
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm mt-2">
                    مدت زمان: {s.duration} دقیقه
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6 border-b border-cyan-900/50 pb-3">مدیریت زمان‌های آزاد</h2>

          <div className="bg-gray-900/40 backdrop-blur-sm border border-cyan-900/40 rounded-2xl p-8">
            <div className="mb-8">
              <label className="block text-gray-300 font-medium mb-3">انتخاب سرویس</label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full md:w-96 bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
              >
                <option value="">یک سرویس انتخاب کنید</option>
                {services.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedServiceId && (
              <form onSubmit={handleAddSlot} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-3">تاریخ</label>
                  <input
                    type="date"
                    value={newSlot.date}
                    onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                    className="w-full bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-medium mb-3">ساعت شروع</label>
                  <input
                    type="time"
                    value={newSlot.startTime}
                    onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                    className="w-full bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-medium mb-3">ساعت پایان</label>
                  <input
                    type="time"
                    value={newSlot.endTime}
                    onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                    className="w-full bg-gray-950/60 border border-cyan-900/50 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    required
                  />
                </div>

                <div className="md:col-span-3 mt-4">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium rounded-xl px-10 py-4 shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    ثبت اسلات جدید
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-white mb-6 border-b border-cyan-900/50 pb-3">مدیریت نظرات کاربران</h2>

          {reviewsLoading ? (
            <div className="text-center py-12 text-cyan-400 animate-pulse">در حال بارگذاری نظرات...</div>
          ) : reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-10">هنوز نظری ثبت نشده است</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-cyan-900/40 bg-gray-900/40 backdrop-blur-sm">
              <table className="min-w-full divide-y divide-cyan-900/30">
                <thead className="bg-gray-950/60">
                  <tr>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">کاربر</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">سرویس</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">امتیاز</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">متن نظر</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">وضعیت</th>
                    <th className="px-6 py-4 text-right font-medium text-cyan-300">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-900/20">
                  {reviews.map((r) => (
                    <tr key={r._id} className="hover:bg-cyan-950/20 transition-colors">
                      <td className="px-6 py-5">{r.user?.name || '—'}</td>
                      <td className="px-6 py-5">{r.service?.title || '—'}</td>
                      <td className="px-6 py-5 font-medium text-amber-300">{r.rating} / 5</td>
                      <td className="px-6 py-5 text-gray-300">{r.comment || 'بدون متن'}</td>
                      <td className="px-6 py-5">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            r.isApproved
                              ? 'bg-green-900/40 text-green-300'
                              : 'bg-yellow-900/40 text-yellow-300'
                          }`}
                        >
                          {r.isApproved ? 'تأیید شده' : 'در انتظار'}
                        </span>
                      </td>
                      <td className="px-6 py-5 space-x-5">
                        {!r.isApproved && (
                          <button
                            onClick={() => approveReview(r._id)}
                            className="text-green-400 hover:text-green-300 transition-colors"
                          >
                            تأیید
                          </button>
                        )}
                        <button
                          onClick={() => deleteReview(r._id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}