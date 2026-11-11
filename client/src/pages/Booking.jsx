import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Ticket,
  CalendarDays,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  CheckCircle,
  Loader2,
} from "lucide-react";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/events/${id}`,
        );
        setEvent(response.data.event || response.data);
      } catch (err) {
        setError("Unable to load event details.");
      }
    };

    fetchEvent();
  }, [id, navigate, token]);

  const handleSendOTP = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/bookings/send-otp",
        { eventId: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setOtpSent(true);
      setMessage(response.data.message || "OTP sent to your email!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        {
          eventId: id,
          otp,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const booking = response.data.booking;

      if (!booking?._id) {
        throw new Error("Booking ID was not returned by the server.");
      }

      navigate(`/payment/${booking._id}`, {
        state: { event },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Booking failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!event && !error) {
    return (
      <div className="min-h-screen bg-[#080914] text-white flex items-center justify-center">
        <Loader2 className="animate-spin text-violet-400" size={35} />
      </div>
    );
  }

  if (error && !event) {
    return (
      <div className="min-h-screen bg-[#080914] text-white flex flex-col items-center justify-center px-4">
        <p className="text-red-400 mb-5">{error}</p>
        <Link to="/" className="text-violet-400">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080914] text-white px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto">
        <Link
          to={`/events/${id}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Event
        </Link>

        <div className="mb-8">
          <p className="text-violet-400 font-semibold text-sm mb-2">
            EVENTORA BOOKING
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Confirm Your Booking
          </h1>

          <p className="text-gray-400 mt-3">
            Complete the verification process to reserve your seat.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
          {/* Event Summary */}
          <div className="bg-[#131525] border border-white/10 rounded-3xl p-6 sm:p-8">
            <div className="w-14 h-14 rounded-2xl bg-violet-600/20 flex items-center justify-center mb-6">
              <Ticket size={28} className="text-violet-400" />
            </div>

            <p className="text-sm text-violet-400 font-semibold mb-2">
              EVENT DETAILS
            </p>

            <h2 className="text-2xl font-bold mb-6">{event.title}</h2>

            <div className="space-y-5 text-gray-300">
              <div className="flex items-center gap-3">
                <CalendarDays className="text-violet-400" size={20} />
                <span>{new Date(event.date).toLocaleDateString()}</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-violet-400" size={20} />
                <span>{event.location}</span>
              </div>

              <div className="flex items-center gap-3">
                <Ticket className="text-violet-400" size={20} />
                <span>{event.availableSeats} seats available</span>
              </div>
            </div>

            <div className="border-t border-white/10 mt-8 pt-6 flex items-center justify-between">
              <span className="text-gray-400">Ticket Price</span>
              <span className="text-2xl font-extrabold text-violet-400">
                Rs. {event.ticketPrice}
              </span>
            </div>
          </div>

          {/* OTP Verification */}
          <div className="bg-[#131525] border border-white/10 rounded-3xl p-6 sm:p-8">
            <div className="w-14 h-14 rounded-2xl bg-fuchsia-600/20 flex items-center justify-center mb-6">
              <ShieldCheck size={28} className="text-fuchsia-400" />
            </div>

            <h2 className="text-2xl font-bold mb-3">Email Verification</h2>

            <p className="text-gray-400 text-sm leading-6 mb-8">
              Verify your email address with a one-time password to confirm your
              booking.
            </p>

            {!otpSent ? (
              <button
                onClick={handleSendOTP}
                disabled={loading || event.availableSeats <= 0}
                className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 py-4 rounded-xl font-bold transition"
              >
                {loading ? "Sending OTP..." : "Send Booking OTP"}
              </button>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-3">
                    Enter 6-Digit OTP
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter OTP"
                    className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-4 outline-none text-center tracking-[10px] text-xl font-bold focus:border-violet-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 py-4 rounded-xl font-bold transition"
                >
                  {loading ? "Confirming..." : "Confirm Booking"}
                  {!loading && <CheckCircle size={19} />}
                </button>

                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="w-full text-sm text-violet-400 hover:text-violet-300 transition"
                >
                  Resend OTP
                </button>
              </form>
            )}

            {message && (
              <p className="mt-5 text-green-400 text-sm bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
                {message}
              </p>
            )}

            {error && event && (
              <p className="mt-5 text-red-400 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                {error}
              </p>
            )}

            <p className="text-xs text-gray-500 mt-8 text-center">
              Your booking will be confirmed after successful OTP verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
