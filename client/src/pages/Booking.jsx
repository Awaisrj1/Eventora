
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
  Sparkles,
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
          `http://localhost:5000/api/events/${id}`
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
        }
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
        }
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
          "Booking failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!event && !error) {
    return (
      <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-[#FF6B5B]" size={38} />
        <p className="text-[#F4EDE0]/60">Loading booking details...</p>
      </div>
    );
  }

  if (error && !event) {
    return (
      <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex flex-col items-center justify-center px-4">
        <p className="text-red-300 mb-5">{error}</p>
        <Link to="/" className="text-[#FF6B5B] hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] relative overflow-x-clip">

      {/* Background effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6B5B]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10">

        <Link
          to={`/events/${id}`}
          className="inline-flex items-center gap-2 text-[#F4EDE0]/60 hover:text-[#FF6B5B] mb-9 transition"
        >
          <ArrowLeft size={18} />
          Back to Event
        </Link>

        {/* Heading */}
        <div className="mb-9">
          <div className="inline-flex items-center gap-2 text-[#FF6B5B] font-bold text-xs uppercase tracking-[2px] mb-3">
            <Sparkles size={15} />
            Eventora Booking
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Confirm Your <span className="text-[#FF6B5B]">Booking.</span>
          </h1>

          <p className="text-[#F4EDE0]/55 mt-3 text-sm sm:text-base">
            Complete the verification process to reserve your seat.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">

          {/* Event Summary */}
          <div className="bg-[#1B2B49]/90 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-8 shadow-xl">

            <div className="w-14 h-14 rounded-2xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 flex items-center justify-center mb-7">
              <Ticket size={27} className="text-[#FF6B5B]" />
            </div>

            <p className="text-xs text-[#FF6B5B] font-bold tracking-[2px] mb-3">
              EVENT DETAILS
            </p>

            <h2 className="text-2xl sm:text-3xl font-extrabold mb-7">
              {event.title}
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#14213D] flex items-center justify-center shrink-0">
                  <CalendarDays className="text-[#FF6B5B]" size={21} />
                </div>
                <div>
                  <p className="text-[#F4EDE0]/45 text-xs mb-1">Event Date</p>
                  <p className="font-semibold text-sm sm:text-base">
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#14213D] flex items-center justify-center shrink-0">
                  <MapPin className="text-[#FF6B5B]" size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-[#F4EDE0]/45 text-xs mb-1">Location</p>
                  <p className="font-semibold text-sm sm:text-base break-words">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#14213D] flex items-center justify-center shrink-0">
                  <Ticket className="text-[#FF6B5B]" size={21} />
                </div>
                <div>
                  <p className="text-[#F4EDE0]/45 text-xs mb-1">
                    Available Seats
                  </p>
                  <p className="font-semibold text-sm sm:text-base">
                    {event.availableSeats}
                  </p>
                </div>
              </div>

            </div>

            <div className="border-t border-[#F4EDE0]/10 mt-8 pt-6 flex items-center justify-between gap-3">
              <span className="text-[#F4EDE0]/55 text-sm">
                Total Ticket Price
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#FF6B5B]">
                Rs. {event.ticketPrice}
              </span>
            </div>
          </div>

          {/* OTP Verification */}
          <div className="bg-[#1B2B49]/90 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-8 shadow-xl">

            <div className="w-14 h-14 rounded-2xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 flex items-center justify-center mb-7">
              <ShieldCheck size={28} className="text-[#FF6B5B]" />
            </div>

            <p className="text-xs text-[#FF6B5B] font-bold tracking-[2px] mb-3">
              SECURE CHECKOUT
            </p>

            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Email Verification
            </h2>

            <p className="text-[#F4EDE0]/55 text-sm leading-7 mb-8">
              Verify your email address with a one-time password to confirm your booking.
            </p>

            {!otpSent ? (
              <button
                onClick={handleSendOTP}
                disabled={loading || event.availableSeats <= 0}
                className="w-full bg-[#FF6B5B] hover:bg-[#ff8173] disabled:opacity-50 text-[#14213D] py-4 rounded-xl font-extrabold transition-all hover:shadow-lg hover:shadow-[#FF6B5B]/20"
              >
                {loading ? "Sending OTP..." : "Send Booking OTP"}
              </button>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-5">

                <div>
                  <label className="block text-sm font-semibold text-[#F4EDE0]/80 mb-3">
                    Enter 6-Digit OTP
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Enter OTP"
                    className="w-full bg-[#14213D] border border-[#F4EDE0]/10 rounded-xl px-4 py-4 outline-none text-center tracking-[10px] text-xl font-bold text-[#F4EDE0] placeholder:text-[#F4EDE0]/30 focus:border-[#FF6B5B]/70 focus:ring-2 focus:ring-[#FF6B5B]/10 transition"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] disabled:opacity-50 text-[#14213D] py-4 rounded-xl font-extrabold transition-all hover:shadow-lg hover:shadow-[#FF6B5B]/20"
                >
                  {loading ? "Confirming..." : "Confirm Booking"}
                  {!loading && <CheckCircle size={19} />}
                </button>

                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="w-full text-sm text-[#FF6B5B] hover:text-[#ff9387] font-semibold transition"
                >
                  Resend OTP
                </button>
              </form>
            )}

            {message && (
              <p className="mt-5 text-green-300 text-sm bg-green-500/10 border border-green-500/20 p-3 rounded-xl">
                {message}
              </p>
            )}

            {error && event && (
              <p className="mt-5 text-red-300 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                {error}
              </p>
            )}

            <div className="border-t border-[#F4EDE0]/10 mt-8 pt-6">
              <p className="text-xs text-[#F4EDE0]/40 text-center leading-6">
                Your booking will proceed to payment after successful OTP verification.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
