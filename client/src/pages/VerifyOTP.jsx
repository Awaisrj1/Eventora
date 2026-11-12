
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Ticket,
  Mail,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        { email, otp }
      );

      const { token, role, name, _id } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id,
          name,
          email,
          role,
        })
      );

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex items-center justify-center px-4 sm:px-6 py-10 relative overflow-hidden">

      {/* Background effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#FF6B5B]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center justify-center gap-3 mb-8 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FF6B5B] flex items-center justify-center text-[#14213D] shadow-lg shadow-[#FF6B5B]/20 group-hover:scale-105 transition">
            <Ticket size={25} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight">
            Event<span className="text-[#FF6B5B]">ora.</span>
          </h1>
        </Link>

        {/* Verification Card */}
        <div className="bg-[#1B2B49]/90 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-9 shadow-2xl shadow-black/20">

          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-[#FF6B5B]/10 border border-[#FF6B5B]/20 flex items-center justify-center">
              <ShieldCheck size={38} className="text-[#FF6B5B]" />
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-[#FF6B5B] text-xs font-bold uppercase tracking-[2px] mb-4">
              <Sparkles size={15} />
              Account Security
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              Verify Your <span className="text-[#FF6B5B]">Email.</span>
            </h2>

            <p className="text-[#F4EDE0]/60 text-sm leading-relaxed">
              Enter the 6-digit verification code sent to your email address.
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#F4EDE0]/80 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 bg-[#14213D] border border-[#F4EDE0]/10 rounded-xl px-4 transition focus-within:border-[#FF6B5B]/70 focus-within:ring-2 focus-within:ring-[#FF6B5B]/10">
                <Mail size={19} className="text-[#FF6B5B] shrink-0" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full min-w-0 bg-transparent py-4 outline-none text-[#F4EDE0] placeholder:text-[#F4EDE0]/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* OTP */}
            <div>
              <label className="block text-sm font-semibold text-[#F4EDE0]/80 mb-2">
                6-Digit OTP
              </label>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter OTP"
                className="w-full bg-[#14213D] border border-[#F4EDE0]/10 rounded-xl px-4 py-4 outline-none text-center tracking-[10px] text-xl font-bold text-[#F4EDE0] placeholder:text-[#F4EDE0]/30 focus:border-[#FF6B5B]/70 focus:ring-2 focus:ring-[#FF6B5B]/10 transition"
                required
              />

              <p className="text-xs text-[#F4EDE0]/40 mt-2">
                Enter all 6 digits to verify your account.
              </p>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-300 text-sm bg-red-500/10 border border-red-400/20 p-3 rounded-xl">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] disabled:opacity-50 py-4 rounded-xl font-extrabold transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B5B]/20 hover:-translate-y-0.5"
            >
              {loading ? "Verifying..." : "Verify Email"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="text-center text-[#F4EDE0]/40 text-xs mt-7">
            Your account security matters to us.
          </p>
        </div>

        <Link
          to="/"
          className="block text-center text-[#F4EDE0]/50 text-sm mt-7 hover:text-[#FF6B5B] transition"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default VerifyOTP;
