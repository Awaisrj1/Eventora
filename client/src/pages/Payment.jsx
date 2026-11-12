
import { useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";
import {
  CreditCard,
  Ticket,
  CalendarDays,
  MapPin,
  ShieldCheck,
  CheckCircle,
  ArrowLeft,
  Loader2,
  Sparkles,
  Clock,
} from "lucide-react";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const event = location.state?.event;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState(false);
  const [message, setMessage] = useState("");

  const handlePayment = async () => {
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/api/bookings/${id}/pay`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPaid(true);
      setMessage(
        response.data.message ||
          "Payment successful. Waiting for admin approval."
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Payment failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] px-4 sm:px-6 py-8 sm:py-12 relative overflow-x-clip">

      {/* Background effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B5B]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#F4EDE0]/60 hover:text-[#FF6B5B] mb-9 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Heading */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 flex items-center justify-center mb-5">
            <CreditCard size={30} className="text-[#FF6B5B]" />
          </div>

          <div className="inline-flex items-center gap-2 text-[#FF6B5B] font-bold text-xs uppercase tracking-[2px] mb-3">
            <Sparkles size={15} />
            Eventora Checkout
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Complete Your <span className="text-[#FF6B5B]">Payment.</span>
          </h1>

          <p className="text-[#F4EDE0]/55 mt-3 text-sm sm:text-base">
            Complete your demo payment to proceed with your booking.
          </p>
        </div>

        {paid ? (
          /* Payment Success */
          <div className="max-w-xl mx-auto bg-[#1B2B49]/90 backdrop-blur-xl border border-green-400/20 rounded-3xl p-7 sm:p-10 text-center shadow-2xl">

            <div className="w-20 h-20 mx-auto rounded-full bg-green-400/10 border border-green-400/20 flex items-center justify-center mb-7">
              <CheckCircle size={43} className="text-green-400" />
            </div>

            <p className="text-green-400 text-xs font-bold uppercase tracking-[2px] mb-3">
              Payment Completed
            </p>

            <h2 className="text-3xl font-extrabold mb-4">
              Payment Successful!
            </h2>

            <p className="text-[#F4EDE0]/60 leading-7 text-sm">
              {message}
            </p>

            <div className="mt-8 p-5 rounded-2xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 text-left">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={21} className="text-[#FF6B5B]" />
                <p className="text-[#FF6B5B] font-bold">
                  Waiting for Admin Approval
                </p>
              </div>

              <p className="text-[#F4EDE0]/60 text-sm leading-6">
                Your booking will be confirmed after the admin approves it.
              </p>
            </div>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-8 bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] py-4 rounded-xl font-extrabold transition-all hover:shadow-lg hover:shadow-[#FF6B5B]/20"
            >
              Back to Home
            </button>
          </div>
        ) : (
          /* Payment Summary */
          <div className="max-w-xl mx-auto bg-[#1B2B49]/90 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-9 shadow-2xl">

            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center">
                <Ticket className="text-[#FF6B5B]" size={24} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold">
                  Booking Summary
                </h2>
                <p className="text-[#F4EDE0]/40 text-xs mt-1">
                  Review your booking before payment
                </p>
              </div>
            </div>

            {event && (
              <div className="space-y-5 mb-8">

                <h3 className="text-2xl font-extrabold">
                  {event.title}
                </h3>

                <div className="flex items-center gap-3 text-[#F4EDE0]/70 text-sm">
                  <CalendarDays size={19} className="text-[#FF6B5B] shrink-0" />
                  {new Date(event.date).toLocaleDateString()}
                </div>

                <div className="flex items-center gap-3 text-[#F4EDE0]/70 text-sm">
                  <MapPin size={19} className="text-[#FF6B5B] shrink-0" />
                  {event.location}
                </div>
              </div>
            )}

            {/* Amount Details */}
            <div className="border-t border-[#F4EDE0]/10 pt-6 space-y-5">

              <div className="flex justify-between gap-3 text-[#F4EDE0]/55 text-sm">
                <span>Ticket Price</span>
                <span>
                  {event ? `Rs. ${event.ticketPrice}` : "Booking confirmed"}
                </span>
              </div>

              <div className="flex justify-between items-center border-t border-[#F4EDE0]/10 pt-5 gap-3">
                <span className="font-bold text-lg">
                  Total Amount
                </span>

                <span className="text-2xl sm:text-3xl font-extrabold text-[#FF6B5B]">
                  {event ? `Rs. ${event.ticketPrice}` : "—"}
                </span>
              </div>
            </div>

            {/* Demo Payment Notice */}
            <div className="mt-8 p-4 rounded-2xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 flex gap-3">
              <ShieldCheck className="text-[#FF6B5B] shrink-0" size={23} />

              <div>
                <p className="font-bold text-sm">
                  Secure Demo Payment
                </p>

                <p className="text-[#F4EDE0]/55 text-xs mt-2 leading-5">
                  This is a demonstration payment. No real money will be deducted.
                </p>
              </div>
            </div>

            {error && (
              <p className="mt-5 text-red-300 text-sm bg-red-500/10 border border-red-400/20 p-3 rounded-xl">
                {error}
              </p>
            )}

            {/* Pay Button */}
            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-7 flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] disabled:opacity-50 py-4 rounded-xl font-extrabold transition-all hover:shadow-lg hover:shadow-[#FF6B5B]/20"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <CreditCard size={19} />
                  Pay Now
                </>
              )}
            </button>

            <p className="text-center text-[#F4EDE0]/35 text-xs mt-5">
              Your booking will be submitted for admin approval after payment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Payment;
