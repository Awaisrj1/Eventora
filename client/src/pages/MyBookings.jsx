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
        },
      );

      setBookings(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load your bookings.",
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
      "Are you sure you want to cancel this booking?",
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
      return "bg-emerald-500/10 text-emerald-400";
    }

    if (status === "cancelled") {
      return "bg-red-500/10 text-red-400";
    }

    return "bg-amber-500/10 text-amber-400";
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white">
      <nav className="border-b border-white/10 bg-[#0d0e1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-violet-600 p-2.5 rounded-xl">
              <Ticket size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold">Eventora</h1>
              <p className="text-xs text-gray-400">My Bookings</p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
          >
            <ArrowLeft size={17} />
            Back Home
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8">
          <p className="text-violet-400 text-sm font-semibold mb-2">
            YOUR EVENTS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">My Bookings</h2>
          <p className="text-gray-400 mt-2">
            Keep track of all your event bookings in one place.
          </p>
        </div>

        <div className="flex justify-between items-center gap-3 mb-6">
          <p className="text-gray-400 text-sm">
            Total bookings:{" "}
            <span className="text-white font-bold">{bookings.length}</span>
          </p>

          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-sm font-semibold"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">
            Loading your bookings...
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-300">
            {error}
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-[#121326] border border-white/10 rounded-2xl p-10 text-center">
            <Ticket size={45} className="mx-auto text-violet-400 mb-4" />
            <h3 className="text-xl font-bold">No bookings yet</h3>
            <p className="text-gray-400 mt-2 mb-6">
              You haven't booked any events yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-xl font-semibold text-sm"
            >
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {bookings.map((booking) => {
              const event = booking.eventId;

              return (
                <div
                  key={booking._id}
                  className="bg-[#121326] border border-white/10 rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex justify-between items-start gap-3 mb-5">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold">
                        {event?.title || "Event unavailable"}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 break-all">
                        Booking ID: {booking._id}
                      </p>
                    </div>

                    <span
                      className={`text-xs px-3 py-1.5 rounded-full capitalize whitespace-nowrap ${getStatusStyle(booking.status)}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm text-gray-300">
                    <p className="flex items-center gap-3">
                      <CalendarDays
                        size={17}
                        className="text-violet-400 shrink-0"
                      />
                      {event?.date
                        ? new Date(event.date).toLocaleDateString()
                        : "Date unavailable"}
                    </p>

                    <p className="flex items-center gap-3">
                      <MapPin size={17} className="text-violet-400 shrink-0" />
                      {event?.location || "Location unavailable"}
                    </p>

                    <p className="flex items-center gap-3">
                      <Clock size={17} className="text-violet-400 shrink-0" />
                      Payment:{" "}
                      <span className="capitalize">
                        {booking.paymentStatus?.replace("_", " ") || "Unknown"}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-between items-center gap-4 border-t border-white/10 mt-5 pt-4">
                    <div>
                      <p className="text-xs text-gray-500">Ticket Amount</p>
                      <p className="text-xl font-bold text-violet-400">
                        Rs. {booking.amount ?? "—"}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {booking.status === "confirmed" && (
                        <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                          <CheckCircle size={16} />
                          Approved
                        </span>
                      )}

                      {booking.status === "cancelled" && (
                        <span className="flex items-center gap-1 text-red-400 text-xs font-semibold">
                          <XCircle size={16} />
                          Cancelled
                        </span>
                      )}

                      {booking.status === "pending" &&
                        booking.paymentStatus === "paid" && (
                          <span className="text-amber-400 text-xs font-semibold">
                            Waiting for approval
                          </span>
                        )}

                      {booking.status === "pending" && (
                        <button
                          disabled={cancellingId === booking._id}
                          onClick={() => handleCancel(booking._id)}
                          className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 disabled:opacity-50 text-xs font-semibold"
                        >
                          {cancellingId === booking._id
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  </div>

                  {booking.rejectionReason && (
                    <p className="mt-4 text-sm text-red-400">
                      Reason: {booking.rejectionReason}
                    </p>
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
