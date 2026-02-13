// frontend/src/pages/Home.jsx
export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Hero Section - بهبودیافته، خواناتر و متمرکز */}
      <section className="relative flex-grow flex items-center justify-center overflow-hidden">
        {/* پس‌زمینه گرادیانت + افکت نئونی قوی‌تر */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(34,211,238,0.18),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_85%,rgba(59,130,246,0.15),transparent_60%)]"></div>
        </div>

        {/* محتوای اصلی - همه چیز وسط‌چین و با کنتراست بالا */}
        <div className="relative z-10 text-center px-6 sm:px-10 max-w-6xl w-full">
          {/* عنوان اصلی - روشن‌تر + سایه نئونی قوی */}
  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight mb-8 md:mb-12 leading-none pt-8 md:pt-12 lg:pt-16 xl:pt-10">
  <span className="bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.8)] block">
    رزرو آنلاین
  </span>
  <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white mt-4 md:mt-8 block drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
    سریع • ساده • مطمئن
  </span>
</h1>

          {/* زیرعنوان - خواناتر و کمی بزرگ‌تر */}
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-100 max-w-4xl mx-auto mb-14 md:mb-20 leading-relaxed font-light drop-shadow-md">
            بهترین متخصصین و خدمات حرفه‌ای رو
            <span className="text-cyan-300 font-semibold"> همین حالا </span>
            با چند کلیک ساده رزرو کنید
          </p>

          {/* دکمه‌ها - بزرگ‌تر، فاصله بیشتر، افکت قوی‌تر */}
          <div className="flex flex-col sm:flex-row gap-6 md:gap-10 justify-center items-center mb-16 md:mb-24">
            <a
              href="/services"
              className="group relative inline-flex items-center justify-center px-14 py-7 text-xl md:text-2xl lg:text-3xl font-bold 
                         bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl overflow-hidden
                         hover:from-cyan-500 hover:to-blue-500 transition-all duration-500
                         shadow-2xl shadow-cyan-900/70 hover:shadow-cyan-700/90
                         transform hover:-translate-y-3 active:scale-95 min-w-[300px] md:min-w-[360px]"
            >
              <span className="relative z-10">مشاهده خدمات</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>

            <a
              href="/login"
              className="group relative inline-flex items-center justify-center px-14 py-7 text-xl md:text-2xl lg:text-3xl font-bold
                         border-2 border-cyan-400/80 text-cyan-300 rounded-2xl
                         hover:bg-cyan-950/60 hover:border-cyan-300 hover:text-cyan-200 hover:shadow-2xl hover:shadow-cyan-500/50
                         transition-all duration-500 min-w-[300px] md:min-w-[360px]"
            >
              ورود / ثبت‌نام
            </a>
          </div>

          {/* ویژگی‌ها - داخل کارت‌های شیشه‌ای با افکت hover */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10 max-w-5xl mx-auto">
            <div className="flex flex-col items-center gap-4 bg-gray-900/60 backdrop-blur-md border border-cyan-900/40 p-8 rounded-2xl hover:border-cyan-600/70 hover:shadow-xl hover:shadow-cyan-900/40 transition-all duration-500">
              <span className="text-cyan-300 text-5xl drop-shadow-lg">⚡</span>
              <span className="text-lg md:text-xl font-medium text-white">رزرو در کمتر از ۳۰ ثانیه</span>
            </div>

            <div className="flex flex-col items-center gap-4 bg-gray-900/60 backdrop-blur-md border border-cyan-900/40 p-8 rounded-2xl hover:border-cyan-600/70 hover:shadow-xl hover:shadow-cyan-900/40 transition-all duration-500">
              <span className="text-cyan-300 text-5xl drop-shadow-lg">★</span>
              <span className="text-lg md:text-xl font-medium text-white">متخصصین با امتیاز بالا</span>
            </div>

            <div className="flex flex-col items-center gap-4 bg-gray-900/60 backdrop-blur-md border border-cyan-900/40 p-8 rounded-2xl hover:border-cyan-600/70 hover:shadow-xl hover:shadow-cyan-900/40 transition-all duration-500">
              <span className="text-cyan-300 text-5xl drop-shadow-lg">🔒</span>
              <span className="text-lg md:text-xl font-medium text-white">پرداخت امن و مطمئن</span>
            </div>
          </div>
        </div>
      </section>

      {/* بخش پایین - چرا ما (اختیاری اما نگه داشتم) */}
      <section className="py-20 md:py-28 border-t border-cyan-900/30 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400 mb-16 drop-shadow-lg">
            چرا ما را انتخاب می‌کنید؟
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="p-10 rounded-3xl bg-gray-900/50 border border-cyan-900/40 hover:border-cyan-600/60 hover:shadow-2xl hover:shadow-cyan-900/40 transition-all duration-500 transform hover:-translate-y-4">
              <div className="text-7xl mb-8 text-cyan-300 drop-shadow-lg">🚀</div>
              <h3 className="text-2xl font-bold text-white mb-5">سرعت بالا</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                بدون معطلی و صف انتظار طولانی — رزرو در چند ثانیه
              </p>
            </div>

            <div className="p-10 rounded-3xl bg-gray-900/50 border border-cyan-900/40 hover:border-cyan-600/60 hover:shadow-2xl hover:shadow-cyan-900/40 transition-all duration-500 transform hover:-translate-y-4">
              <div className="text-7xl mb-8 text-cyan-300 drop-shadow-lg">✓</div>
              <h3 className="text-2xl font-bold text-white mb-5">اعتماد و کیفیت</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                فقط متخصصین تأییدشده با نظرات واقعی کاربران
              </p>
            </div>

            <div className="p-10 rounded-3xl bg-gray-900/50 border border-cyan-900/40 hover:border-cyan-600/60 hover:shadow-2xl hover:shadow-cyan-900/40 transition-all duration-500 transform hover:-translate-y-4">
              <div className="text-7xl mb-8 text-cyan-300 drop-shadow-lg">🕒</div>
              <h3 className="text-2xl font-bold text-white mb-5">۲۴ ساعته</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                هر زمان که بخواهید رزرو کنید — بدون محدودیت زمانی
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}