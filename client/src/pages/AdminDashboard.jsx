import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ManageEvents from "./ManageEvents";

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
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  // ==============================
  // STATES: Dashboard data control
  // ==============================

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");

  // Controls which dashboard section is visible
  const [activeTab, setActiveTab] = useState("bookings");

  // Logged-in admin information
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ==============================
  // FUNCTION: Fetch all bookings
  // ==============================

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/bookings/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setBookings(response.data);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // FUNCTION: Check admin access
  // Runs when dashboard opens
  // ==============================

  useEffect(() => {
    if (!token || user.role !== "admin") {
      navigate("/login");
      return;
    }

    fetchBookings();
  }, []);

  // ==============================
  // FUNCTION: Approve a booking
  // ==============================

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);

      await axios.put(
        `http://localhost:5000/api/bookings/${id}/confirm`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      await fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Approval failed.");
    } finally {
      setProcessingId(null);
    }
  };

  // ==============================
  // FUNCTION: Reject a booking
  // ==============================

  const handleReject = async (id) => {
    const reason = window.prompt("Enter rejection reason:");

    if (!reason || !reason.trim()) return;

    try {
      setProcessingId(id);

      await axios.put(
        `http://localhost:5000/api/bookings/${id}/reject`,
        { rejectionReason: reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      await fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Rejection failed.");
    } finally {
      setProcessingId(null);
    }
  };

  // ==============================
  // FUNCTION: Admin logout
  // ==============================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ==============================
  // CALCULATE BOOKING STATISTICS
  // ==============================

  const pending = bookings.filter(
    (b) => b.status === "pending" && b.paymentStatus === "paid",
  ).length;

  const confirmed = bookings.filter((b) => b.status === "confirmed").length;

  const cancelled = bookings.filter((b) => b.status === "cancelled").length;

  // ==============================
  // FUNCTION: Filter bookings
  // ==============================

  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pending") return booking.status === "pending";

    return booking.status === activeFilter;
  });

  // ==============================
  // DASHBOARD STATISTICS CARDS
  // ==============================

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: Ticket,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Pending Approval",
      value: pending,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: "Confirmed",
      value: confirmed,
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Cancelled",
      value: cancelled,
      icon: XCircle,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  // ==============================
  // DASHBOARD UI
  // ==============================

  return (
    <div className="min-h-screen bg-[#080914] text-white">
      {/* ==============================
          NAVBAR
      ============================== */}

      <nav className="border-b border-white/10 bg-[#0d0e1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600 p-2.5 rounded-xl">
              <Ticket size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold">Eventora</h1>
              <p className="text-xs text-gray-400">Admin Dashboard</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10 text-sm"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* ==============================
            DASHBOARD WELCOME SECTION
        ============================== */}

        <div className="mb-8">
          <p className="text-violet-400 text-sm font-semibold mb-2">
            ADMIN PANEL
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold">
            Welcome Back, Admin 👋
          </h2>

          <p className="text-gray-400 mt-2">
            Manage event bookings and customer requests.
          </p>
        </div>

        {/* ==============================
            STATISTICS CARDS
        ============================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-[#121326] border border-white/10 rounded-2xl p-4 sm:p-6"
              >
                <div
                  className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon size={21} />
                </div>

                <p className="text-gray-400 text-xs sm:text-sm">{stat.title}</p>

                <h3 className="text-2xl sm:text-3xl font-bold mt-1">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>

        {/* ==============================
            DASHBOARD NAVIGATION TABS
        ============================== */}

        <div className="flex gap-3 mb-8 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition ${
              activeTab === "bookings"
                ? "bg-violet-600 text-white"
                : "bg-[#151629] text-gray-400 hover:bg-white/10"
            }`}
          >
            <Ticket size={18} />
            Bookings
          </button>

          <button
            onClick={() => setActiveTab("events")}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition ${
              activeTab === "events"
                ? "bg-violet-600 text-white"
                : "bg-[#151629] text-gray-400 hover:bg-white/10"
            }`}
          >
            <CalendarDays size={18} />
            Manage Events
          </button>
        </div>

        {/* ==============================
            BOOKING MANAGEMENT SECTION
            Visible when Bookings tab is active
        ============================== */}

        {activeTab === "bookings" && (
          <div>
            {/* Booking section heading and refresh button */}

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold">Booking Management</h3>

                <p className="text-gray-400 text-sm mt-1">
                  Review and manage customer bookings.
                </p>
              </div>

              <button
                onClick={fetchBookings}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-sm font-semibold"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            {/* Booking status filters */}

            <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
              {["all", "pending", "confirmed", "cancelled"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize whitespace-nowrap transition ${
                    activeFilter === filter
                      ? "bg-violet-600 text-white"
                      : "bg-[#151629] text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Booking loading, error and empty states */}

            {loading ? (
              <div className="text-center py-16 text-gray-400">
                Loading bookings...
              </div>
            ) : error ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-300">
                {error}
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="bg-[#121326] border border-white/10 rounded-2xl p-12 text-center">
                <LayoutDashboard
                  size={40}
                  className="mx-auto text-gray-500 mb-4"
                />

                <h3 className="text-lg font-semibold">No bookings found</h3>

                <p className="text-gray-400 text-sm mt-2">
                  There are no bookings in this category yet.
                </p>
              </div>
            ) : (
              /* Booking cards */

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {filteredBookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="bg-[#121326] border border-white/10 rounded-2xl p-5 sm:p-6"
                  >
                    {/* Event title and booking status */}

                    <div className="flex justify-between items-start gap-3 mb-5">
                      <div>
                        <h4 className="font-bold text-lg">
                          {booking.eventId?.title || "Event unavailable"}
                        </h4>

                        <p className="text-gray-500 text-xs mt-1 break-all">
                          Booking ID: {booking._id}
                        </p>
                      </div>

                      <span
                        className={`text-xs px-3 py-1.5 rounded-full capitalize whitespace-nowrap ${
                          booking.status === "confirmed"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : booking.status === "cancelled"
                              ? "bg-red-500/10 text-red-400"
                              : "bg-amber-500/10 text-amber-400"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    {/* Customer and event information */}

                    <div className="space-y-3 text-sm text-gray-300">
                      <p className="flex items-center gap-3">
                        <User size={16} className="text-violet-400" />
                        {booking.userId?.name || "Unknown user"}
                      </p>

                      <p className="flex items-center gap-3 break-all">
                        <Mail size={16} className="text-violet-400 shrink-0" />
                        {booking.userId?.email || "No email"}
                      </p>

                      <p className="flex items-center gap-3">
                        <CalendarDays size={16} className="text-violet-400" />

                        {booking.eventId?.date
                          ? new Date(booking.eventId.date).toLocaleDateString()
                          : "Date unavailable"}
                      </p>

                      <p className="flex items-center gap-3">
                        <MapPin size={16} className="text-violet-400" />
                        {booking.eventId?.location || "Location unavailable"}
                      </p>
                    </div>

                    {/* Payment information and admin actions */}

                    <div className="flex justify-between items-center gap-3 border-t border-white/10 mt-5 pt-4">
                      <div>
                        <p className="text-gray-500 text-xs">Ticket Amount</p>

                        <p className="text-xl font-bold text-violet-400">
                          Rs. {booking.amount ?? "—"}
                        </p>

                        <p className="text-xs text-gray-400 mt-1 capitalize">
                          Payment: {booking.paymentStatus?.replace("_", " ")}
                        </p>
                      </div>

                      {/* Approve and reject buttons */}

                      {booking.status === "pending" &&
                        booking.paymentStatus === "paid" && (
                          <div className="flex gap-2">
                            <button
                              disabled={processingId === booking._id}
                              onClick={() => handleApprove(booking._id)}
                              className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-xs sm:text-sm font-semibold"
                            >
                              Approve
                            </button>

                            <button
                              disabled={processingId === booking._id}
                              onClick={() => handleReject(booking._id)}
                              className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-xs sm:text-sm font-semibold"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==============================
            EVENT MANAGEMENT SECTION
            Visible when Manage Events tab is active
        ============================== */}

        {activeTab === "events" && <ManageEvents />}
      </main>
    </div>
  );
}

export default AdminDashboard;
