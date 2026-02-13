// src/pages/ServiceDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const serviceRes = await api.get(`/services/${id}`);
        setService(serviceRes.data);

        const reviewRes = await api.get(`/reviews/service/${id}`);
        setReviews(reviewRes.data.reviews?.filter((r) => r.isApproved) || []);
      } catch (err) {
        toast.error('خطا در بارگذاری اطلاعات سرویس');
        navigate('/services');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/reviews', {
        serviceId: id,
        rating,
        comment,
      });

      toast.success('نظر شما ثبت شد و پس از تأیید نمایش داده خواهد شد');
      setComment('');
      setRating(5);
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ثبت نظر');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl animate-pulse flex items-center gap-3">
          <svg
            className="animate-spin h-7 w-7"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          در حال بارگذاری...
        </div>
      </div>
    );
  }

  if (!service) return null;

  // تبدیل امن averageRating به عدد + مقدار پیش‌فرض 0
  const averageRating = Number.parseFloat(service?.averageRating) || 0;
  const reviewCount = reviews.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gray-900/70 backdrop-blur-xl border border-cyan-900/40 rounded-2xl shadow-2xl shadow-cyan-950/40 overflow-hidden">
          <div className="p-8 md:p-10 lg:p-12">
            {/* اطلاعات اصلی سرویس */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">
              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent mb-5 leading-tight">
                  {service.title}
                </h1>

                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-6 md:gap-10 items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex text-amber-400 text-3xl drop-shadow-md">
                      {'★'.repeat(Math.round(averageRating))}
                      {'☆'.repeat(5 - Math.round(averageRating))}
                    </div>
                    <div className="text-gray-300 text-xl font-medium">
                      {averageRating.toFixed(1)}
                      <span className="text-gray-500 mr-1.5">({reviewCount} نظر)</span>
                    </div>
                  </div>

                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    {service.price?.toLocaleString() || '—'}
                    <span className="text-xl font-normal text-gray-400 mr-2">تومان</span>
                  </div>

                  <div className="text-gray-300 text-xl">
                    مدت زمان:{' '}
                    <span className="text-white font-semibold">
                      {service.duration || '—'} دقیقه
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate(`/booking/${id}`)}
                className="mt-4 md:mt-0 self-start md:self-center px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xl rounded-xl shadow-2xl shadow-cyan-900/50 hover:shadow-cyan-700/70 transition-all duration-300 transform hover:-translate-y-2 active:scale-95 min-w-[240px]"
              >
                رزرو این سرویس
              </button>
            </div>

            {/* نظرات کاربران */}
            <div className="border-t border-cyan-900/50 pt-10">
              <h2 className="text-3xl font-bold text-white mb-8">نظرات کاربران</h2>

              {reviews.length === 0 ? (
                <div className="bg-gray-950/50 border border-cyan-900/30 rounded-xl p-10 text-center">
                  <div className="text-6xl mb-6 text-cyan-600/40">💬</div>
                  <p className="text-gray-300 text-xl mb-3">
                    هنوز هیچ نظر تأییدشده‌ای وجود ندارد
                  </p>
                  <p className="text-gray-500">اولین نفری باشید که نظر می‌دهد!</p>
                </div>
              ) : (
                <div className="space-y-7">
                  {reviews.map((review) => (
                    <div
                      key={review._id}
                      className="bg-gray-950/50 border border-cyan-900/30 rounded-xl p-7 hover:border-cyan-700/60 transition-all duration-300"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <div>
                          <p className="font-semibold text-white text-lg">
                            {review.user?.name || 'کاربر ناشناس'}
                          </p>
                          <div className="flex text-amber-400 mt-2 text-2xl">
                            {'★'.repeat(review.rating || 0)}
                            {'☆'.repeat(5 - (review.rating || 0))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 whitespace-nowrap">
                          {new Date(review.createdAt).toLocaleDateString('fa-IR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <p className="text-gray-300 leading-relaxed whitespace-pre-line text-base">
                        {review.comment || 'بدون متن اضافی'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* فرم ثبت نظر */}
            <div className="mt-14 border-t border-cyan-900/50 pt-10">
              <h3 className="text-3xl font-bold text-white mb-7">ثبت نظر شما</h3>

              <form onSubmit={handleSubmitReview} className="space-y-8">
                <div>
                  <label className="block text-gray-300 font-medium text-lg mb-4">
                    امتیاز شما (۱ تا ۵)
                  </label>
                  <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className={`w-16 h-16 rounded-2xl text-2xl font-bold transition-all duration-300 shadow-lg
                          ${
                            rating >= n
                              ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-white scale-110 shadow-amber-900/50 ring-2 ring-amber-400/50'
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:scale-105'
                          }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-medium text-lg mb-4">
                    نظر و تجربه شما
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={6}
                    className="w-full px-6 py-5 bg-gray-950/70 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300 text-base leading-relaxed"
                    placeholder="لطفاً تجربه خودتون رو با جزئیات بنویسید... این نظر به کاربران دیگر خیلی کمک می‌کنه"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-5 px-8 rounded-xl text-white font-bold text-xl transition-all duration-300 transform
                    ${
                      submitting
                        ? 'bg-gray-800 cursor-not-allowed'
                        : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-2xl shadow-cyan-900/50 hover:shadow-cyan-700/70 hover:-translate-y-1.5 active:scale-[0.98]'
                    }`}
                >
                  {submitting ? 'در حال ارسال نظر...' : 'ارسال نظر'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}