import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Ticket, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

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
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
      );

      const { token, role, name, email, _id } = response.data;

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

      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center">
            <Ticket size={25} />
          </div>
          <h1 className="text-3xl font-extrabold">
            Event<span className="text-violet-400">ora.</span>
          </h1>
        </Link>

        <div className="bg-[#131525] border border-white/10 rounded-3xl p-8 shadow-2xl shadow-violet-900/10">
          <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>

          <p className="text-gray-400 mb-8">
            Login to continue your event experience.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 bg-[#080914] border border-white/10 rounded-xl px-4">
                <Mail size={19} className="text-violet-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-4 outline-none text-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Password
              </label>

              <div className="flex items-center gap-3 bg-[#080914] border border-white/10 rounded-xl px-4">
                <Lock size={19} className="text-violet-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-transparent py-4 outline-none text-white"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 py-4 rounded-xl font-bold transition"
            >
              {loading ? "Logging in..." : "Login to Eventora"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-violet-400 font-semibold hover:text-violet-300"
            >
              Create Account
            </Link>
          </p>
        </div>

        <Link
          to="/"
          className="block text-center text-gray-500 text-sm mt-7 hover:text-white"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
