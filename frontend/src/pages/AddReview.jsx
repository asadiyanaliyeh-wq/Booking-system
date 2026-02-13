import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function AddReview() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/reviews', {
        serviceId,
        rating,
        comment,
      });
      toast.success('نظر شما با موفقیت ثبت شد ✓');
      setTimeout(() => navigate('/my-bookings'), 1800);
    } catch (err) {
      toast.error(err.response?.data?.message || 'خطا در ثبت نظر');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg bg-gray-900/60 backdrop-blur-xl border border-cyan-900/40 rounded-2xl shadow-2xl shadow-cyan-950/30 p-8 md:p-10">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-8 text-center">
          نظر شما درباره این سرویس
        </h2>

        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className="block text-gray-300 font-medium mb-3">
              امتیاز شما (۱ تا ۵)
            </label>
            <div className="flex gap-3 justify-center">
              {[1,2,3,4,5].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`w-12 h-12 rounded-full text-xl font-bold transition-all duration-300
                    ${rating >= n 
                      ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-900/40 scale-110' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gray-300 font-medium mb-3">
              تجربه و نظر شما
            </label>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              rows={6}
              className="w-full px-5 py-4 bg-gray-950/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
              placeholder="لطفاً تجربه خودتون رو با جزئیات بنویسید... (اختیاری)"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg transition-all duration-300 transform
              ${submitting 
                ? 'bg-gray-800 cursor-not-allowed' 
                : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 hover:-translate-y-1 active:scale-[0.98]'}`}
          >
            {submitting ? 'در حال ارسال...' : 'ارسال نظر'}
          </button>
        </form>
      </div>
    </div>
  );
}