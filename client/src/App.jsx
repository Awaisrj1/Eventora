import { useEffect, useState } from "react";
import axios from "axios";

import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Ticket,
  Search,
  Sparkles,
  Menu,
} from "lucide-react";

import { Routes, Route, Link } from "react-router-dom";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";
import AdminDashboard from "./pages/AdminDashboard";
import MyBookings from "./pages/MyBookings";

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events");
        setEvents(response.data);
      } catch (err) {
        setError("Unable to load events. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const defaultImage =
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900";

  const eventImages = {
    Music: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
    Technology:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
    Business:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
    Festival:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
  };

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isLoggedIn = !!localStorage.getItem("token");
  const isAdmin = currentUser.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white">
      {/* Navbar */}

      <nav
        className={`sticky top-0 z-50 relative transition-all duration-500 ${
          isScrolled
            ? "border-b border-violet-400/20 bg-[#080914]/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(124,58,237,0.15)]"
            : "border-b border-transparent bg-[#080914]"
        }`}
      >
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            isScrolled
              ? "opacity-100 bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-blue-500/20"
              : "opacity-0"
          }`}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-600/30">
                <Ticket size={22} className="text-white" />
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Event<span className="text-violet-400">ora</span>
                  <span className="text-violet-400">.</span>
                </h1>
                <p className="text-[9px] text-gray-500 tracking-[3px] uppercase">
                  Make Moments
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-full p-1.5">
              <a
                href="#home"
                className="px-5 py-2 rounded-full bg-violet-600 text-white text-sm font-medium"
              >
                Home
              </a>

              <a
                href="#events"
                className="px-5 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm transition"
              >
                Explore Events
              </a>

              {isLoggedIn && !isAdmin && (
                <Link
                  to="/my-bookings"
                  className="px-5 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm transition"
                >
                  My Bookings
                </Link>
              )}

              {isLoggedIn && isAdmin && (
                <Link
                  to="/admin"
                  className="px-5 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm transition"
                >
                  Admin Dashboard
                </Link>
              )}

              <a
                href="#about"
                className="px-5 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 text-sm transition"
              >
                About Us
              </a>
            </div>

            {/* Desktop Actions + Mobile Menu Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="hidden sm:block px-4 py-2.5 text-sm font-semibold text-gray-300 hover:text-white transition"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-violet-600/20 transition"
                  >
                    Get Started
                    <ArrowRight size={16} />
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold border border-white/10 hover:bg-white/10 transition"
                >
                  Logout
                </button>
              )}

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl border border-white/10 hover:bg-white/10 transition"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#131525] border-t border-white/10 shadow-xl p-5 space-y-2 z-50">
            <a
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-violet-600 hover:text-white transition"
            >
              Home
            </a>

            <a
              href="#events"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-violet-600 hover:text-white transition"
            >
              Explore Events
            </a>

            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-violet-600 hover:text-white transition"
            >
              About Us
            </a>

            {isLoggedIn && !isAdmin && (
              <Link
                to="/my-bookings"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-violet-300 hover:bg-violet-600/20 transition"
              >
                My Bookings
              </Link>
            )}

            {isLoggedIn && isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-violet-300 hover:bg-violet-600/20 transition"
              >
                Admin Dashboard
              </Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-violet-300 hover:bg-violet-600/20 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl bg-violet-600 text-white text-center font-semibold"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-700/20 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 border border-violet-500/30 bg-violet-500/10 px-4 py-2 rounded-full text-violet-300 text-sm mb-8">
            <Sparkles size={16} />
            Discover experiences that matter
          </div>

          <h1 className="text-4xl md:text-7xl font-bold leading-tight max-w-4xl mx-auto">
            Find Your Next
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Unforgettable Event
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mt-6">
            Discover amazing events, connect with people and create memories
            that last forever.
          </p>

          <div className="max-w-2xl mx-auto mt-10 bg-[#151626] border border-white/10 rounded-xl p-2 flex items-center gap-3">
            <Search className="text-gray-400 ml-3" size={21} />

            <input
              type="text"
              placeholder="Discover amazing events..."
              className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 py-3 min-w-0"
            />

            <a
              href="#events"
              className="bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-lg font-semibold text-sm transition"
            >
              Explore
            </a>
          </div>

          <div className="flex justify-center gap-10 mt-12 text-sm text-gray-400">
            <div>
              <p className="text-2xl font-bold text-white">Amazing</p>
              <p>Experiences</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Easy</p>
              <p>Booking</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Secure</p>
              <p>Payments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-violet-400 text-sm font-semibold mb-3">
              DISCOVER
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Upcoming Events</h2>
            <p className="text-gray-400 mt-3">
              Explore events and find your next experience.
            </p>
          </div>

          <span className="hidden sm:flex items-center gap-2 text-violet-400 text-sm">
            <Ticket size={18} />
            Live Events
          </span>
        </div>

        {loading && (
          <p className="text-gray-400 text-center py-16">
            Loading amazing events...
          </p>
        )}

        {error && <p className="text-red-400 text-center py-10">{error}</p>}

        {!loading && !error && events.length === 0 && (
          <p className="text-gray-400 text-center py-16">
            No upcoming events available right now.
          </p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {events.map((event) => (
            <div
              key={event._id}
              className="bg-[#131525] border border-white/10 rounded-2xl overflow-hidden hover:border-violet-500/50 transition duration-300 group"
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={eventImages[event.category] || defaultImage}
                  alt={event.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = defaultImage;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                <span className="absolute top-4 left-4 bg-violet-600 px-3 py-1 rounded-full text-xs font-semibold">
                  {event.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold mb-4">{event.title}</h3>

                <p className="text-gray-400 text-sm line-clamp-2 mb-5">
                  {event.description}
                </p>

                <div className="space-y-3 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={17} className="text-violet-400" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={17} className="text-violet-400" />
                    {event.location}
                  </div>
                </div>

                <div className="border-t border-white/10 mt-5 pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Ticket Price</p>
                    <p className="text-xl font-bold text-violet-400">
                      Rs. {event.ticketPrice}
                    </p>
                  </div>

                  <Link
                    to={
                      localStorage.getItem("token")
                        ? `/events/${event._id}`
                        : "/login"
                    }
                    className="flex items-center gap-2 bg-white/10 hover:bg-violet-600 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                  >
                    View Event
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xl font-bold">
            Event<span className="text-violet-500">ora.</span>
          </p>
          <p className="text-sm text-gray-500">
            © 2026 Eventora. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events/:id" element={<EventDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/book/:id" element={<Booking />} />
      <Route path="/payment/:id" element={<Payment />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/my-bookings" element={<MyBookings />} />
    </Routes>
  );
}

export default App;
