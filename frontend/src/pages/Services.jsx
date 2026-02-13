// src/pages/Services.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || 'خطا در بارگذاری خدمات');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleBook = (serviceId) => {
    navigate(`/booking/${serviceId}`);
  };

  const handleViewDetails = (serviceId) => {
    navigate(`/service/${serviceId}`);
  };

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl animate-pulse flex items-center gap-3">
          <svg className="animate-spin h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          در حال بارگذاری خدمات...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* هدر صفحه */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
            خدمات قابل رزرو
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            بهترین متخصصین و خدمات حرفه‌ای را با چند کلیک ساده رزرو کنید
          </p>
        </div>

        {/* جستجو */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جستجو در سرویس های اینفورمانتیک بین الملل"
              className="w-full px-6 py-5 bg-gray-900/60 border border-cyan-900/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 text-lg"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-cyan-500/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6 text-cyan-500/30">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-4">
              هیچ خدماتی با این عبارت یافت نشد
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              عبارت جستجو را تغییر دهید یا خدمات جدید را بعداً بررسی کنید
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-medium shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 transition-all duration-300 transform hover:-translate-y-1"
            >
              نمایش همه خدمات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                onViewDetails={handleViewDetails}
                onBook={handleBook}
              />
            ))}
          </div>
        )}

        {/* تعداد کل خدمات */}
        {services.length > 0 && (
          <div className="text-center mt-16 text-gray-500">
            <p className="text-lg">
              {filteredServices.length} سرویس از مجموع {services.length} سرویس نمایش داده شد
            </p>
          </div>
        )}
      </div>
    </div>
  );
}