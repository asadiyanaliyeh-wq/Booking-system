// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-black to-gray-950 text-gray-300 border-t border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8">
          <div className="text-center md:text-right order-2 md:order-1">
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide">
              سیستم رزرو آنلاین
            </p>
            <p className="mt-2.5 text-sm md:text-base text-gray-400 font-light">
              رزرو آسان • سریع • مطمئن
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm md:text-base order-1 md:order-2">
            <a
              href="/"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:underline underline-offset-4"
            >
              صفحه اصلی
            </a>
            <a
              href="/services"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:underline underline-offset-4"
            >
              خدمات
            </a>
            <a
              href="/my-bookings"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:underline underline-offset-4"
            >
              رزروهای من
            </a>
            <a
              href="/profile"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:underline underline-offset-4"
            >
              پروفایل
            </a>
            <a
              href="/contact" 
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:underline underline-offset-4"
            >
              تماس با ما
            </a>
          </div>

          <div className="text-center md:text-left text-sm text-gray-500 order-3 md:order-3">
            <p>
              © {new Date().getFullYear()} تمامی حقوق محفوظ است
            </p>
            <p className="mt-2">
              ساخته شده با ❤️ توسط{' '}
              <a
                href="https://t.me/ali_asadian" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-medium"
              >
                عالیه اسدیان
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800/70 text-center text-sm text-gray-600">
          <p>طراحی شده با عشق برای تجربه بهتر شما</p>
        </div>
      </div>
    </footer>
  );
}