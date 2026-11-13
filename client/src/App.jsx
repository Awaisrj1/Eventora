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
import API_URL from "./config/api";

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
        const response = await axios.get(`${API_URL}/api/events`);
        setEvents(
          Array.isArray(response.data)
            ? response.data
            : response.data.events || [],
        );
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
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] overflow-x-clip">
      {/* NAVBAR */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#14213D]/80 backdrop-blur-2xl border-b border-white/10 shadow-xl"
            : "bg-[#14213D]/40 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF6B5B] flex items-center justify-center">
              <Ticket size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Event<span className="text-[#FF6B5B]">ora</span>
            </h1>
          </a>

          <div className="hidden lg:flex items-center gap-2 bg-white/10 border border-white/10 rounded-full p-1.5">
            <a
              href="#home"
              className="px-5 py-2 rounded-full bg-white/10 text-sm"
            >
              Home
            </a>
            <a
              href="#events"
              className="px-5 py-2 rounded-full text-sm hover:text-[#FF6B5B] transition"
            >
              Events
            </a>

            {isLoggedIn && !isAdmin && (
              <Link
                to="/my-bookings"
                className="px-5 py-2 rounded-full text-sm hover:text-[#FF6B5B] transition"
              >
                My Bookings
              </Link>
            )}

            {isLoggedIn && isAdmin && (
              <Link
                to="/admin"
                className="px-5 py-2 rounded-full text-sm hover:text-[#FF6B5B] transition"
              >
                Admin Dashboard
              </Link>
            )}

            <a
              href="#about"
              className="px-5 py-2 rounded-full text-sm hover:text-[#FF6B5B] transition"
            >
              About Us
            </a>
          </div>

          <div className="flex items-center gap-3">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="hidden sm:block text-sm font-semibold hover:text-[#FF6B5B] transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#FF6B5B] hover:bg-[#ff8275] text-white px-5 py-3 rounded-full text-sm font-bold transition flex items-center gap-2"
                >
                  Get Started <ArrowRight size={16} />
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-[#FF6B5B] hover:bg-[#ff8275] text-white px-5 py-3 rounded-full text-sm font-bold transition"
              >
                Logout
              </button>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2.5 rounded-full border border-white/20"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-[#14213D] border-t border-white/10 p-5 space-y-2">
            <a
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-white/10"
            >
              Home
            </a>
            <a
              href="#events"
              onClick={() => setIsMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-white/10"
            >
              Events
            </a>
            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-white/10"
            >
              About Us
            </a>

            {isLoggedIn && !isAdmin && (
              <Link
                to="/my-bookings"
                onClick={() => setIsMenuOpen(false)}
                className="block p-3 rounded-xl hover:bg-white/10"
              >
                My Bookings
              </Link>
            )}

            {isLoggedIn && isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="block p-3 rounded-xl hover:bg-white/10"
              >
                Admin Dashboard
              </Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block p-3 rounded-xl hover:bg-white/10"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block p-3 rounded-xl bg-[#FF6B5B] text-center font-bold"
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
                className="block w-full text-left p-3 text-[#FF6B5B]"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-[760px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?w=2000')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#14213D] via-[#14213D]/90 to-[#14213D]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14213D] via-transparent to-[#14213D]/40" />
        <div className="absolute inset-0 bg-[#FF6B5B]/10 mix-blend-screen" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20 grid lg:grid-cols-[1.5fr_0.8fr] gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/15 rounded-full px-5 py-3 text-sm mb-8">
              <Sparkles size={17} className="text-[#FF6B5B]" />
              Book <span className="text-[#FF6B5B]">•</span> Attend{" "}
              <span className="text-[#FF6B5B]">•</span> Enjoy
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
              Moments that
              <br />
              bring us
              <span className="text-[#FF6B5B]"> together.</span>
            </h1>

            <p className="text-[#F4EDE0]/80 text-base sm:text-lg max-w-xl mt-8 leading-relaxed">
              Discover unforgettable experiences, explore amazing events and
              create memories that stay with you forever.
            </p>

            <div className="flex flex-wrap items-center gap-5 mt-10">
              <a
                href="#events"
                className="bg-[#FF6B5B] hover:bg-[#ff8275] px-8 py-4 rounded-full font-bold flex items-center gap-3 transition shadow-xl shadow-[#FF6B5B]/20"
              >
                Explore Events <ArrowRight size={19} />
              </a>

              <a
                href="#events"
                className="flex items-center gap-3 font-semibold hover:text-[#FF6B5B] transition"
              >
                <span className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center">
                  ▶
                </span>
                Discover More
              </a>
            </div>
          </div>

          {/* FEATURED EVENT CARD */}
          <div className="w-full max-w-md mx-auto lg:ml-auto bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[30px] p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-5">
              <CalendarDays size={23} className="text-[#FF6B5B]" />
              <h2 className="text-xl font-semibold">Featured Event</h2>
            </div>

            <div className="relative h-52 rounded-2xl overflow-hidden">
              <img
                src={
                  events.length > 0
                    ? eventImages[events[0].category] || defaultImage
                    : defaultImage
                }
                alt="Featured Event"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/80 to-transparent" />
              <span className="absolute top-4 left-4 bg-[#FF6B5B] px-4 py-2 rounded-xl text-sm font-bold">
                Upcoming
              </span>
            </div>

            {events.length > 0 ? (
              <>
                <h3 className="text-2xl font-bold mt-5">{events[0].title}</h3>

                <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-[#F4EDE0]/80">
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#FF6B5B]" />
                    {events[0].location}
                  </span>
                  <span className="bg-[#FF6B5B] px-3 py-1 rounded-full text-white">
                    {events[0].category}
                  </span>
                </div>

                <div className="border-t border-white/20 mt-5 pt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-white/60">Ticket Price</p>
                    <p className="text-xl font-bold">
                      Rs. {events[0].ticketPrice}
                    </p>
                  </div>

                  <Link
                    to={isLoggedIn ? `/events/${events[0]._id}` : "/login"}
                    className="bg-[#FF6B5B] hover:bg-[#ff8275] px-5 py-3 rounded-full text-sm font-bold flex items-center gap-2 transition"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-white/70 mt-5">
                {loading
                  ? "Loading featured event..."
                  : "No featured events available."}
              </p>
            )}
          </div>
        </div>

        {/* BENEFITS BAR */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-5 sm:px-8 pb-6">
          <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <CalendarDays size={32} className="text-[#FF6B5B] shrink-0" />
              <div>
                <p className="font-semibold">Easy Booking</p>
                <p className="text-xs text-white/60 mt-1">
                  Book in a few clicks
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Ticket size={32} className="text-[#FF6B5B] shrink-0" />
              <div>
                <p className="font-semibold">Great Events</p>
                <p className="text-xs text-white/60 mt-1">
                  Experiences worth sharing
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Sparkles size={32} className="text-[#FF6B5B] shrink-0" />
              <div>
                <p className="font-semibold">Instant Updates</p>
                <p className="text-xs text-white/60 mt-1">Stay in the loop</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={32} className="text-[#FF6B5B] shrink-0" />
              <div>
                <p className="font-semibold">Explore More</p>
                <p className="text-xs text-white/60 mt-1">
                  Find your next experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section
        id="events"
        className="bg-[#F4EDE0] text-[#14213D] py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
            <div>
              <p className="text-[#FF6B5B] text-sm font-bold tracking-[4px] mb-3">
                DISCOVER
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold">
                Upcoming Events
              </h2>
              <p className="text-[#14213D]/65 mt-4">
                Find something exciting. Make it memorable.
              </p>
            </div>

            <span className="flex items-center gap-2 text-sm font-semibold">
              <Ticket size={19} className="text-[#FF6B5B]" />
              Live Events
            </span>
          </div>

          {loading && (
            <p className="text-center py-16">Loading amazing events...</p>
          )}

          {error && <p className="text-red-600 text-center py-10">{error}</p>}

          {!loading && !error && events.length === 0 && (
            <p className="text-center py-16">
              No upcoming events available right now.
            </p>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-[#14213D]/10 border border-[#14213D]/5 group hover:-translate-y-2 transition duration-300"
              >
                <div className="h-56 relative overflow-hidden">
                  <img
                    src={eventImages[event.category] || defaultImage}
                    alt={event.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = defaultImage;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-[#FF6B5B] text-white px-4 py-2 rounded-full text-xs font-bold">
                    {event.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{event.title}</h3>

                  <p className="text-[#14213D]/65 text-sm line-clamp-2 mb-5">
                    {event.description}
                  </p>

                  <div className="space-y-3 text-sm text-[#14213D]/70">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-[#FF6B5B]" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={17} className="text-[#FF6B5B]" />
                      {event.location}
                    </div>
                  </div>

                  <div className="border-t border-[#14213D]/10 mt-6 pt-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#14213D]/50">Ticket Price</p>
                      <p className="text-xl font-bold text-[#FF6B5B]">
                        Rs. {event.ticketPrice}
                      </p>
                    </div>

                    <Link
                      to={isLoggedIn ? `/events/${event._id}` : "/login"}
                      className="flex items-center gap-2 bg-[#14213D] hover:bg-[#FF6B5B] text-white px-4 py-3 rounded-xl text-sm font-semibold transition"
                    >
                      View Event <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section
        id="about"
        className="relative bg-[#F4EDE0] text-[#14213D] py-20 sm:py-28 overflow-hidden"
      >
        {/* Decorative Background */}
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#FF6B5B]/10 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-[#14213D]/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="relative h-[380px] sm:h-[480px] rounded-[32px] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200"
                  alt="People enjoying a live event"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/60 to-transparent" />
              </div>

              <div className="absolute -bottom-7 right-4 sm:-right-6 bg-[#14213D] text-[#F4EDE0] rounded-2xl p-5 sm:p-6 shadow-xl max-w-[230px]">
                <Sparkles size={25} className="text-[#FF6B5B] mb-3" />
                <p className="text-2xl font-bold">More than</p>
                <p className="text-[#FF6B5B] text-xl font-bold">just events.</p>
                <p className="text-white/60 text-xs mt-2">
                  Creating moments worth remembering.
                </p>
              </div>
            </div>

            {/* Content Side */}
            <div className="pt-5 lg:pt-0">
              <p className="text-[#FF6B5B] font-bold tracking-[4px] text-sm mb-4">
                GET TO KNOW US
              </p>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                We bring
                <span className="text-[#FF6B5B]"> people </span>
                and experiences together.
              </h2>

              <p className="text-[#14213D]/65 leading-relaxed mt-7">
                Eventora is an event discovery and booking platform designed to
                make finding and attending events easier. From exciting music
                nights to professional conferences, we help you discover
                experiences that match your interests.
              </p>

              <p className="text-[#14213D]/65 leading-relaxed mt-4">
                We believe every event is an opportunity to connect, explore
                something new and create unforgettable memories. Our goal is to
                make your event journey simple, convenient and enjoyable.
              </p>

              {/* Mission & Vision */}
              <div className="grid sm:grid-cols-2 gap-4 mt-9">
                <div className="bg-white rounded-2xl p-5 border border-[#14213D]/5 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center mb-4">
                    <Ticket size={22} className="text-[#FF6B5B]" />
                  </div>
                  <h3 className="font-bold text-lg">Our Mission</h3>
                  <p className="text-sm text-[#14213D]/60 mt-2 leading-relaxed">
                    Making event discovery and booking simple for everyone.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-[#14213D]/5 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center mb-4">
                    <Sparkles size={22} className="text-[#FF6B5B]" />
                  </div>
                  <h3 className="font-bold text-lg">Our Vision</h3>
                  <p className="text-sm text-[#14213D]/60 mt-2 leading-relaxed">
                    Bringing people closer through memorable experiences.
                  </p>
                </div>
              </div>

              <a
                href="#events"
                className="inline-flex items-center gap-3 mt-9 bg-[#14213D] hover:bg-[#FF6B5B] text-white px-7 py-4 rounded-full font-bold transition-all duration-300"
              >
                Explore Our Events
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="footer"
        className="bg-[#14213D] border-t border-white/10 py-10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-5">
          <h2 className="text-2xl font-extrabold">
            Event<span className="text-[#FF6B5B]">ora.</span>
          </h2>
          <p className="text-sm text-white/50 text-center">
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
