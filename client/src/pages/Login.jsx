
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config/api";
import axios from "axios";
import {
  Ticket,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, formData);

      const { token, role, name, email, _id } = response.data;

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

      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex items-center justify-center px-4 py-10 sm:px-6 relative overflow-hidden">

      {/* Background effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#FF6B5B]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-9 group">
          <div className="w-12 h-12 rounded-2xl bg-[#FF6B5B] flex items-center justify-center text-[#14213D] shadow-lg shadow-[#FF6B5B]/20 group-hover:scale-105 transition">
            <Ticket size={25} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight">
            Event<span className="text-[#FF6B5B]">ora.</span>
          </h1>
        </Link>

        {/* Login Card */}
        <div className="bg-[#1B2B49]/90 backdrop-blur-xl border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-9 shadow-2xl shadow-black/20">

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-[#FF6B5B] text-xs font-bold uppercase tracking-[2px] mb-4">
              <Sparkles size={15} />
              Welcome Back
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              Let's get you <span className="text-[#FF6B5B]">in.</span>
            </h2>

            <p className="text-[#F4EDE0]/60 text-sm leading-relaxed">
              Login to discover experiences, book events and make memories.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#F4EDE0]/80 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 bg-[#14213D] border border-[#F4EDE0]/10 rounded-xl px-4 transition focus-within:border-[#FF6B5B]/70 focus-within:ring-2 focus-within:ring-[#FF6B5B]/10">
                <Mail size={19} className="text-[#FF6B5B] shrink-0" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-4 outline-none text-[#F4EDE0] placeholder:text-[#F4EDE0]/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#F4EDE0]/80 mb-2">
                Password
              </label>

              <div className="flex items-center gap-3 bg-[#14213D] border border-[#F4EDE0]/10 rounded-xl px-4 transition focus-within:border-[#FF6B5B]/70 focus-within:ring-2 focus-within:ring-[#FF6B5B]/10">
                <Lock size={19} className="text-[#FF6B5B] shrink-0" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-transparent py-4 outline-none text-[#F4EDE0] placeholder:text-[#F4EDE0]/30 text-sm"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#F4EDE0]/40 hover:text-[#FF6B5B] transition shrink-0"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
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
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] text-[#14213D] disabled:opacity-50 py-4 rounded-xl font-extrabold transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B5B]/20 hover:-translate-y-0.5"
            >
              {loading ? "Logging in..." : "Login to Eventora"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          {/* Register link */}
          <p className="text-center text-[#F4EDE0]/60 text-sm mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#FF6B5B] font-bold hover:text-[#ff9387] transition"
            >
              Create Account
            </Link>
          </p>
        </div>

        {/* Back home */}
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

export default Login;
