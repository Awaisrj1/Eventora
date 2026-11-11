import { useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import {
  CreditCard,
  Ticket,
  CalendarDays,
  MapPin,
  ShieldCheck,
  CheckCircle,
  ArrowLeft,
  Loader2,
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
        `http://localhost:5000/api/bookings/${id}/pay`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setPaid(true);
      setMessage(
        response.data.message ||
          "Payment successful. Waiting for admin approval.",
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Payment failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-violet-600/20 flex items-center justify-center mb-5">
            <CreditCard size={32} className="text-violet-400" />
          </div>

          <p className="text-violet-400 font-semibold text-sm mb-2">
            EVENTORA CHECKOUT
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Complete Your Payment
          </h1>

          <p className="text-gray-400 mt-3">
            Complete your demo payment to proceed with your booking.
          </p>
        </div>

        {paid ? (
          <div className="max-w-xl mx-auto bg-[#131525] border border-green-500/20 rounded-3xl p-8 sm:p-10 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-6">
              <CheckCircle size={45} className="text-green-400" />
            </div>

            <h2 className="text-2xl font-bold mb-3">Payment Successful!</h2>

            <p className="text-gray-400 leading-7">{message}</p>

            <div className="mt-7 p-4 rounded-xl bg-violet-600/10 border border-violet-500/20">
              <p className="text-violet-300 font-semibold">
                Waiting for Admin Approval
              </p>
              <p className="text-gray-400 text-sm mt-2">
                Your booking will be confirmed after the admin approves it.
              </p>
            </div>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-7 bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 rounded-xl font-bold hover:opacity-90 transition"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <div className="max-w-xl mx-auto bg-[#131525] border border-white/10 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-7">
              <Ticket className="text-violet-400" size={25} />
              <h2 className="text-xl font-bold">Booking Summary</h2>
            </div>

            {event && (
              <div className="space-y-5 mb-8">
                <h3 className="text-2xl font-bold">{event.title}</h3>

                <div className="flex items-center gap-3 text-gray-300">
                  <CalendarDays size={19} className="text-violet-400" />
                  {new Date(event.date).toLocaleDateString()}
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin size={19} className="text-violet-400" />
                  {event.location}
                </div>
              </div>
            )}

            <div className="border-t border-white/10 pt-6 space-y-4">
              <div className="flex justify-between text-gray-400">
                <span>Ticket Price</span>
                <span>
                  {event ? `Rs. ${event.ticketPrice}` : "Booking confirmed"}
                </span>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-5">
                <span className="font-bold text-lg">Total Amount</span>

                <span className="text-2xl font-extrabold text-violet-400">
                  {event ? `Rs. ${event.ticketPrice}` : "—"}
                </span>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-violet-600/10 border border-violet-500/20 flex gap-3">
              <ShieldCheck className="text-violet-400 shrink-0" size={22} />

              <div>
                <p className="font-semibold text-sm">Secure Demo Payment</p>
                <p className="text-gray-400 text-xs mt-1 leading-5">
                  This is a demonstration payment. No real money will be
                  deducted.
                </p>
              </div>
            </div>

            {error && (
              <p className="mt-5 text-red-400 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-7 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 py-4 rounded-xl font-bold transition"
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
          </div>
        )}
      </div>
    </div>
  );
}

export default Payment;
