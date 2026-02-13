// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// صفحات
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Services from './pages/Services';
import BookingPage from './pages/BookingPage';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import AddReview from './pages/AddReview';
import ServiceDetail from './pages/ServiceDetail';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          {/* صفحات عمومی */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* صفحات فقط برای کاربران لاگین‌شده */}
          <Route element={<ProtectedRoute />}>
            <Route path="/services" element={<Services />} />
            <Route path="/booking/:serviceId" element={<BookingPage />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/add-review/:serviceId" element={<AddReview />} />
            <Route path="/service/:id" element={<ServiceDetail />} />
          </Route>

          {/* صفحه 404 */}
          <Route path="*" element={
            <div className="flex items-center justify-center min-h-[60vh] text-2xl text-gray-600">
              404 — صفحه مورد نظر یافت نشد
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}