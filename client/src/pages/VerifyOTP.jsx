import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Ticket, Mail, ShieldCheck, ArrowRight } from "lucide-react";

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
        { email, otp },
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
        }),
      );

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white flex items-center justify-center px-4 sm:px-6 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center">
            <Ticket size={25} />
          </div>
          <h1 className="text-3xl font-extrabold">
            Event<span className="text-violet-400">ora.</span>
          </h1>
        </Link>

        <div className="bg-[#131525] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-violet-900/10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-violet-600/20 flex items-center justify-center">
              <ShieldCheck size={34} className="text-violet-400" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center mb-2">
            Verify Your Email
          </h2>

          <p className="text-gray-400 text-center mb-8">
            Enter the 6-digit OTP sent to your email address.
          </p>

          <form onSubmit={handleVerify} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Email Address
              </label>
              <div className="flex items-center gap-3 bg-[#080914] border border-white/10 rounded-xl px-4">
                <Mail size={19} className="text-violet-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full min-w-0 bg-transparent py-4 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                6-Digit OTP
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

            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 py-4 rounded-xl font-bold transition"
            >
              {loading ? "Verifying..." : "Verify Email"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VerifyOTP;
