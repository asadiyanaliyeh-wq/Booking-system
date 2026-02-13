// src/components/ServiceCard.jsx
export default function ServiceCard({ service, onViewDetails, onBook }) {
  const stars = Math.round(Number(service.averageRating || 0));

  return (
    <div className="group bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-cyan-900/30 hover:border-cyan-700/60 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/40">
      <div className="p-6 md:p-7">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors duration-300">
          {service.title}
        </h3>

        <p className="text-gray-400 mb-5 line-clamp-3 min-h-[4.5rem] text-sm md:text-base leading-relaxed">
          {service.description}
        </p>

        <div className="flex items-center mb-5">
          <div className="flex text-amber-400 text-lg">
            {'★'.repeat(stars)}
            {'☆'.repeat(5 - stars)}
          </div>
          <span className="mr-3 text-sm text-gray-500">
            ({service.reviewCount || 0})
          </span>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {service.price.toLocaleString()}
            <span className="text-lg text-gray-400 font-normal mr-1.5">تومان</span>
          </div>

          <span className="text-sm text-cyan-400/80 bg-cyan-950/40 px-3.5 py-1 rounded-full border border-cyan-900/50">
            {service.duration} دقیقه
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onViewDetails(service._id)}
            className="py-3 px-5 border border-cyan-600/70 text-cyan-400 rounded-xl font-medium 
                     hover:bg-cyan-950/40 hover:border-cyan-500/70 hover:text-cyan-300 
                     transition-all duration-300 active:scale-[0.98]"
          >
            جزئیات
          </button>

          <button
            onClick={() => onBook(service._id)}
            className="py-3 px-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-medium
                     hover:from-cyan-500 hover:to-blue-500 
                     shadow-lg shadow-cyan-900/40 hover:shadow-cyan-700/60 
                     transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98]"
          >
            رزرو سریع
          </button>
        </div>
      </div>
    </div>
  );
}