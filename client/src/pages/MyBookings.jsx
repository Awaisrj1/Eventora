
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Ticket,
  CalendarDays,
  MapPin,
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Sparkles,
  Loader2,
} from "lucide-react";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/bookings/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load your bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);

      await axios.delete(`http://localhost:5000/api/bookings/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await fetchBookings();
      alert("Booking cancelled successfully.");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to cancel booking.");
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "confirmed") {
      return "bg-green-400/10 text-green-400 border-green-400/20";
    }

    if (status === "cancelled") {
      return "bg-red-400/10 text-red-400 border-red-400/20";
    }

    return "bg-amber-400/10 text-amber-400 border-amber-400/20";
  };

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] relative overflow-x-clip">

      {/* Background effects */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-[#FF6B5B]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#F4EDE0]/10 bg-[#14213D]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-[#FF6B5B] text-[#14213D] p-2.5 rounded-xl">
              <Ticket size={22} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Eventora
              </h1>
              <p className="text-xs text-[#F4EDE0]/50">
                My Bookings
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-[#F4EDE0]/65 hover:text-[#FF6B5B] transition"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Back Home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 relative z-10">

        {/* Page Heading */}
        <div className="mb-9">
          <div className="flex items-center gap-2 text-[#FF6B5B] text-xs font-bold uppercase tracking-[2px] mb-3">
            <Sparkles size={15} />
            Your Events
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold">
            My <span className="text-[#FF6B5B]">Bookings.</span>
          </h2>

          <p className="text-[#F4EDE0]/55 mt-3 text-sm sm:text-base">
            Keep track of all your event bookings in one place.
          </p>
        </div>

        {/* Booking Count & Refresh */}
        <div className="flex justify-between items-center gap-3 mb-7">
          <p className="text-[#F4EDE0]/55 text-sm">
            Total bookings:{" "}
            <span className="text-[#F4EDE0] font-bold">
              {bookings.length}
            </span>
          </p>

          <button
            onClick={fetchBookings}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B2B49] border border-[#F4EDE0]/10 hover:border-[#FF6B5B]/40 hover:text-[#FF6B5B] disabled:opacity-50 text-sm font-semibold transition"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-24">
            <Loader2 size={35} className="animate-spin text-[#FF6B5B] mx-auto mb-4" />
            <p className="text-[#F4EDE0]/55">
              Loading your bookings...
            </p>
          </div>

        ) : error ? (

          /* Error */
          <div className="bg-red-400/10 border border-red-400/20 rounded-2xl p-6 text-red-300">
            {error}
          </div>

        ) : bookings.length === 0 ? (

          /* Empty State */
          <div className="bg-[#1B2B49]/80 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-10 sm:p-14 text-center">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-[#FF6B5B]/10 flex items-center justify-center mb-6">
              <Ticket size={40} className="text-[#FF6B5B]" />
            </div>

            <h3 className="text-2xl font-extrabold">
              No Bookings Yet
            </h3>

            <p className="text-[#F4EDE0]/50 mt-3 mb-7 text-sm">
              You haven't booked any events yet. Your next experience is waiting!
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] px-6 py-3 rounded-xl font-bold text-sm transition"
            >
              <Ticket size={17} />
              Explore Events
            </Link>
          </div>

        ) : (

          /* Booking Cards */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {bookings.map((booking) => {
              const event = booking.eventId;

              return (
                <div
                  key={booking._id}
                  className="bg-[#1B2B49]/85 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-2xl p-5 sm:p-6 hover:border-[#FF6B5B]/30 transition-all duration-300 shadow-lg"
                >

                  {/* Card Header */}
                  <div className="flex justify-between items-start gap-3 mb-6">

                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-extrabold break-words">
                        {event?.title || "Event unavailable"}
                      </h3>

                      <p className="text-xs text-[#F4EDE0]/35 mt-2 break-all">
                        Booking ID: {booking._id}
                      </p>
                    </div>

                    <span
                      className={`text-xs px-3 py-1.5 rounded-full border capitalize whitespace-nowrap font-semibold ${getStatusStyle(booking.status)}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-4 text-sm text-[#F4EDE0]/65">

                    <p className="flex items-center gap-3">
                      <CalendarDays
                        size={18}
                        className="text-[#FF6B5B] shrink-0"
                      />

                      {event?.date
                        ? new Date(event.date).toLocaleDateString()
                        : "Date unavailable"}
                    </p>

                    <p className="flex items-center gap-3">
                      <MapPin
                        size={18}
                        className="text-[#FF6B5B] shrink-0"
                      />

                      {event?.location || "Location unavailable"}
                    </p>

                    <p className="flex items-center gap-3">
                      <Clock
                        size={18}
                        className="text-[#FF6B5B] shrink-0"
                      />

                      <span>
                        Payment:{" "}
                        <span className="capitalize text-[#F4EDE0]">
                          {booking.paymentStatus?.replace("_", " ") || "Unknown"}
                        </span>
                      </span>
                    </p>
                  </div>

                  {/* Price & Actions */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-t border-[#F4EDE0]/10 mt-6 pt-5">

                    <div>
                      <p className="text-xs text-[#F4EDE0]/40 mb-1">
                        Ticket Amount
                      </p>

                      <p className="text-2xl font-extrabold text-[#FF6B5B]">
                        Rs. {booking.amount ?? "—"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                      {booking.status === "confirmed" && (
                        <span className="flex items-center gap-1.5 text-green-400 text-xs font-bold">
                          <CheckCircle size={16} />
                          Approved
                        </span>
                      )}

                      {booking.status === "cancelled" && (
                        <span className="flex items-center gap-1.5 text-red-400 text-xs font-bold">
                          <XCircle size={16} />
                          Cancelled
                        </span>
                      )}

                      {booking.status === "pending" &&
                        booking.paymentStatus === "paid" && (
                          <span className="text-amber-400 text-xs font-bold">
                            Waiting for approval
                          </span>
                        )}

                      {booking.status === "pending" && (
                        <button
                          disabled={cancellingId === booking._id}
                          onClick={() => handleCancel(booking._id)}
                          className="px-4 py-2.5 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 hover:bg-red-400/20 disabled:opacity-50 text-xs font-bold transition"
                        >
                          {cancellingId === booking._id
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Rejection Reason */}
                  {booking.rejectionReason && (
                    <div className="mt-5 p-3 rounded-xl bg-red-400/10 border border-red-400/20">
                      <p className="text-xs text-red-300 leading-5">
                        <span className="font-bold">Reason: </span>
                        {booking.rejectionReason}
                      </p>
                    </div>
                  )}

                </div>
              );
            })}

          </div>
        )}
      </main>
    </div>
  );
}

export default MyBookings;
