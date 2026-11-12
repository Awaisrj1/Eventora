
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ManageEvents from "./ManageEvents";
import API_URL from "../config/api";
import {
  LayoutDashboard,
  Ticket,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  LogOut,
  CalendarDays,
  MapPin,
  User,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Loader2,
  Crown,
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("bookings");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/api/bookings/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || user.role !== "admin") {
      navigate("/login");
      return;
    }

    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);

      await axios.put(
        `${API_URL}/api/bookings/${id}/confirm`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Approval failed.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt("Enter rejection reason:");

    if (!reason || !reason.trim()) return;

    try {
      setProcessingId(id);

      await axios.put(
         `${API_URL}/api/bookings/${id}/reject`,
        { rejectionReason: reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Rejection failed.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const pending = bookings.filter(
    (b) => b.status === "pending" && b.paymentStatus === "paid"
  ).length;

  const confirmed = bookings.filter(
    (b) => b.status === "confirmed"
  ).length;

  const cancelled = bookings.filter(
    (b) => b.status === "cancelled"
  ).length;

  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pending") return booking.status === "pending";

    return booking.status === activeFilter;
  });

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: Ticket,
      color: "text-[#FF6B5B]",
      bg: "bg-[#FF6B5B]/10",
      border: "border-[#FF6B5B]/20",
    },
    {
      title: "Pending Approval",
      value: pending,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    {
      title: "Confirmed",
      value: confirmed,
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
    {
      title: "Cancelled",
      value: cancelled,
      icon: XCircle,
      color: "text-red-400",
      bg: "bg-red-400/10",
      border: "border-red-400/20",
    },
  ];

  const filters = ["all", "pending", "confirmed", "cancelled"];

  const getStatusStyle = (status) => {
    if (status === "confirmed") {
      return "bg-emerald-400/10 text-emerald-400 border-emerald-400/20";
    }

    if (status === "cancelled") {
      return "bg-red-400/10 text-red-400 border-red-400/20";
    }

    return "bg-amber-400/10 text-amber-400 border-amber-400/20";
  };

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] relative overflow-x-clip">

      {/* Background Effects */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#FF6B5B]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[150px] pointer-events-none" />

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#F4EDE0]/10 bg-[#14213D]/85 backdrop-blur-2xl">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center gap-3">

          <div className="flex items-center gap-3">
            <div className="bg-[#FF6B5B] text-[#14213D] p-3 rounded-xl shadow-lg shadow-[#FF6B5B]/20">
              <Ticket size={23} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight">
                Eventora<span className="text-[#FF6B5B]">.</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-[#F4EDE0]/45 uppercase tracking-[2px]">
                Administration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">

            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F4EDE0]/5 border border-[#F4EDE0]/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="text-xs text-[#F4EDE0]/70">
                Admin Access
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-[#F4EDE0]/10 hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-300 text-sm font-semibold transition"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-[28px] border border-[#F4EDE0]/10 bg-gradient-to-br from-[#23395F] via-[#1B2B49] to-[#172640] p-6 sm:p-9 lg:p-12 mb-8 shadow-2xl">

          <div className="absolute -right-16 -top-28 w-80 h-80 rounded-full border border-[#FF6B5B]/10" />
          <div className="absolute -right-5 -top-16 w-60 h-60 rounded-full border border-[#FF6B5B]/10" />
          <div className="absolute right-12 top-10 w-40 h-40 bg-[#FF6B5B]/10 blur-3xl rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 text-[#FF8B7F] text-[10px] sm:text-xs font-bold uppercase tracking-[2px] mb-5">
                <Crown size={14} />
                Admin Control Center
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                Welcome Back,
                <br />
                <span className="text-[#FF6B5B]">
                  {user.name?.split(" ")[0] || "Admin"}.
                </span>
              </h2>

              <p className="text-[#F4EDE0]/60 mt-4 text-sm sm:text-base leading-7 max-w-xl">
                Your events, your bookings, your control. Manage everything happening across Eventora from one place.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <div className="flex items-center gap-2 text-xs text-[#F4EDE0]/70">
                  <ShieldCheck size={17} className="text-[#FF6B5B]" />
                  Secure Admin Panel
                </div>

                <span className="w-1 h-1 rounded-full bg-[#F4EDE0]/30" />

                <div className="flex items-center gap-2 text-xs text-[#F4EDE0]/70">
                  <Sparkles size={16} className="text-[#FF6B5B]" />
                  Eventora Management
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-center w-48 h-48 rounded-full border border-[#FF6B5B]/20 bg-[#FF6B5B]/5">
              <div className="w-36 h-36 rounded-full border border-[#FF6B5B]/30 bg-[#FF6B5B]/10 flex items-center justify-center">
                <LayoutDashboard size={65} className="text-[#FF6B5B]" strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="mb-10">

          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[#FF6B5B] text-[10px] font-bold uppercase tracking-[2px] mb-1">
                Overview
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Dashboard Statistics
              </h3>
            </div>

            <span className="hidden sm:flex items-center gap-2 text-xs text-[#F4EDE0]/40">
              <ArrowUpRight size={15} />
              Live booking data
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="group relative overflow-hidden bg-[#1B2B49]/80 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:border-[#FF6B5B]/30 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${stat.bg} border ${stat.border} flex items-center justify-center mb-5`}>
                    <Icon size={21} className={stat.color} />
                  </div>

                  <p className="text-[#F4EDE0]/50 text-xs sm:text-sm font-medium">
                    {stat.title}
                  </p>

                  <div className="flex items-end justify-between mt-2">
                    <h4 className="text-3xl sm:text-4xl font-black tracking-tight">
                      {stat.value}
                    </h4>

                    <Icon
                      size={25}
                      className={`${stat.color} opacity-20 group-hover:opacity-60 transition`}
                    />
                  </div>

                  <div className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full ${stat.bg} transition-all duration-500`} />
                </div>
              );
            })}
          </div>
        </section>

        {/* MAIN DASHBOARD PANEL */}
        <section className="bg-[#1B2B49]/65 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl overflow-hidden shadow-2xl">

          {/* Tabs Header */}
          <div className="p-4 sm:p-6 border-b border-[#F4EDE0]/10">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

              <div>
                <p className="text-[#FF6B5B] text-[10px] font-bold uppercase tracking-[2px] mb-1">
                  Workspace
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold">
                  Management Center
                </h3>
              </div>

              <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#14213D] border border-[#F4EDE0]/10">

                <button
                  onClick={() => setActiveTab("bookings")}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeTab === "bookings"
                      ? "bg-[#FF6B5B] text-[#14213D] shadow-lg shadow-[#FF6B5B]/15"
                      : "text-[#F4EDE0]/50 hover:text-[#F4EDE0]"
                  }`}
                >
                  <Ticket size={17} />
                  Bookings
                </button>

                <button
                  onClick={() => setActiveTab("events")}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeTab === "events"
                      ? "bg-[#FF6B5B] text-[#14213D] shadow-lg shadow-[#FF6B5B]/15"
                      : "text-[#F4EDE0]/50 hover:text-[#F4EDE0]"
                  }`}
                >
                  <CalendarDays size={17} />
                  Manage Events
                </button>
              </div>
            </div>
          </div>

          {/* BOOKINGS TAB */}
          {activeTab === "bookings" && (
            <div className="p-4 sm:p-6 lg:p-7">

              {/* Booking Heading */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7">

                <div>
                  <h4 className="text-lg sm:text-xl font-extrabold">
                    Booking Management
                  </h4>
                  <p className="text-[#F4EDE0]/45 text-xs sm:text-sm mt-1">
                    Review, approve and manage customer requests.
                  </p>
                </div>

                <button
                  onClick={fetchBookings}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] text-sm font-bold transition disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                  Refresh Bookings
                </button>
              </div>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
                {filters.map((filter) => {
                  const count =
                    filter === "all"
                      ? bookings.length
                      : bookings.filter((b) => b.status === filter).length;

                  return (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold capitalize whitespace-nowrap transition-all ${
                        activeFilter === filter
                          ? "bg-[#FF6B5B] text-[#14213D]"
                          : "bg-[#14213D] border border-[#F4EDE0]/10 text-[#F4EDE0]/55 hover:border-[#FF6B5B]/30 hover:text-[#F4EDE0]"
                      }`}
                    >
                      {filter}
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                        activeFilter === filter
                          ? "bg-[#14213D]/10"
                          : "bg-[#F4EDE0]/10"
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Loading */}
              {loading ? (
                <div className="text-center py-20">
                  <Loader2 size={35} className="animate-spin text-[#FF6B5B] mx-auto mb-4" />
                  <p className="text-[#F4EDE0]/50 text-sm">
                    Loading booking information...
                  </p>
                </div>

              ) : error ? (

                <div className="bg-red-400/10 border border-red-400/20 rounded-2xl p-6 text-red-300 text-sm">
                  {error}
                </div>

              ) : filteredBookings.length === 0 ? (

                <div className="bg-[#14213D]/60 border border-[#F4EDE0]/10 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#FF6B5B]/10 flex items-center justify-center mx-auto mb-5">
                    <LayoutDashboard size={30} className="text-[#FF6B5B]" />
                  </div>

                  <h4 className="text-lg font-bold">
                    No Bookings Found
                  </h4>

                  <p className="text-[#F4EDE0]/45 text-sm mt-2">
                    There are no bookings in this category yet.
                  </p>
                </div>

              ) : (

                /* BOOKING CARDS */
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

                  {filteredBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="group bg-[#14213D]/75 border border-[#F4EDE0]/10 rounded-2xl p-5 sm:p-6 hover:border-[#FF6B5B]/30 transition-all duration-300"
                    >

                      {/* Card Header */}
                      <div className="flex justify-between items-start gap-3 mb-6">

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B5B]" />
                            <span className="text-[10px] text-[#F4EDE0]/40 font-bold uppercase tracking-[1.5px]">
                              Booking Details
                            </span>
                          </div>

                          <h4 className="font-extrabold text-lg sm:text-xl break-words">
                            {booking.eventId?.title || "Event unavailable"}
                          </h4>

                          <p className="text-[#F4EDE0]/30 text-[10px] mt-2 break-all">
                            ID: {booking._id}
                          </p>
                        </div>

                        <span className={`text-[10px] sm:text-xs px-3 py-1.5 rounded-full border capitalize whitespace-nowrap font-bold ${getStatusStyle(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>

                      {/* Customer Details */}
                      <div className="bg-[#1B2B49] rounded-xl p-4 mb-5 border border-[#F4EDE0]/5">

                        <p className="text-[10px] uppercase tracking-[1.5px] text-[#FF6B5B] font-bold mb-3">
                          Customer Information
                        </p>

                        <div className="space-y-3">

                          <p className="flex items-center gap-3 text-sm text-[#F4EDE0]/80">
                            <User size={16} className="text-[#FF6B5B] shrink-0" />
                            {booking.userId?.name || "Unknown user"}
                          </p>

                          <p className="flex items-center gap-3 text-sm text-[#F4EDE0]/60 break-all">
                            <Mail size={16} className="text-[#FF6B5B] shrink-0" />
                            {booking.userId?.email || "No email"}
                          </p>
                        </div>
                      </div>

                      {/* Event Information */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                            <CalendarDays size={18} className="text-[#FF6B5B]" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[10px] text-[#F4EDE0]/35 uppercase tracking-wider">
                              Event Date
                            </p>
                            <p className="text-xs sm:text-sm text-[#F4EDE0]/80 mt-1">
                              {booking.eventId?.date
                                ? new Date(booking.eventId.date).toLocaleDateString()
                                : "Date unavailable"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                            <MapPin size={18} className="text-[#FF6B5B]" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[10px] text-[#F4EDE0]/35 uppercase tracking-wider">
                              Location
                            </p>
                            <p className="text-xs sm:text-sm text-[#F4EDE0]/80 mt-1 break-words">
                              {booking.eventId?.location || "Location unavailable"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Price and Payment */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#F4EDE0]/10 pt-5">

                        <div>
                          <p className="text-[10px] text-[#F4EDE0]/40 uppercase tracking-[1.5px]">
                            Ticket Amount
                          </p>

                          <p className="text-2xl font-black text-[#FF6B5B] mt-1">
                            Rs. {booking.amount ?? "—"}
                          </p>

                          <p className="text-[11px] text-[#F4EDE0]/45 mt-1 capitalize">
                            Payment: {booking.paymentStatus?.replace("_", " ") || "Unknown"}
                          </p>
                        </div>

                        {/* Admin Actions */}
                        {booking.status === "pending" &&
                          booking.paymentStatus === "paid" && (

                            <div className="flex gap-2 w-full sm:w-auto">

                              <button
                                disabled={processingId === booking._id}
                                onClick={() => handleApprove(booking._id)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 hover:bg-emerald-500 hover:text-[#14213D] disabled:opacity-50 text-xs sm:text-sm font-bold transition"
                              >
                                {processingId === booking._id ? (
                                  <Loader2 size={15} className="animate-spin" />
                                ) : (
                                  <CheckCircle size={15} />
                                )}
                                Approve
                              </button>

                              <button
                                disabled={processingId === booking._id}
                                onClick={() => handleReject(booking._id)}
                                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 hover:bg-red-500 hover:text-white disabled:opacity-50 text-xs sm:text-sm font-bold transition"
                              >
                                <XCircle size={15} />
                                Reject
                              </button>
                            </div>
                          )}

                        {booking.status === "confirmed" && (
                          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                            <CheckCircle size={17} />
                            Approved
                          </div>
                        )}

                        {booking.status === "cancelled" && (
                          <div className="flex items-center gap-2 text-red-400 text-xs font-bold">
                            <XCircle size={17} />
                            Cancelled
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                </div>
              )}
            </div>
          )}

          {/* MANAGE EVENTS TAB */}
          {activeTab === "events" && (
            <div className="p-3 sm:p-6">
              <ManageEvents />
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col sm:flex-row justify-between items-center gap-3 py-7 mt-5 text-center sm:text-left">
          <p className="text-[#F4EDE0]/35 text-xs">
            © Eventora. Admin Management Portal.
          </p>

          <div className="flex items-center gap-2 text-xs text-[#F4EDE0]/40">
            <ShieldCheck size={15} className="text-[#FF6B5B]" />
            Secure Administration
          </div>
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
