import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";

export function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email === "admin@realestate.com" && formData.password === "admin123") {
      navigate("/admin/dashboard");
    } else {
      setError("Invalid email or password");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  return (
    <div className="min-h-screen flex">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1A3C5E] via-[#1A3C5E] to-[#0F2642] relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-full h-32">
            <svg viewBox="0 0 1200 120" className="w-full h-full">
              <path
                d="M0,60 L50,50 L100,70 L150,40 L200,60 L250,50 L300,70 L350,40 L400,60 L450,50 L500,70 L550,40 L600,60 L650,50 L700,70 L750,40 L800,60 L850,50 L900,70 L950,40 L1000,60 L1050,50 L1100,70 L1150,40 L1200,60 L1200,120 L0,120 Z"
                fill="rgba(255,255,255,0.1)"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full relative z-10 p-12">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-6">
            <span className="text-[#1A3C5E] font-bold text-4xl">RE</span>
          </div>
          <h1 className="text-white text-4xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Admin Portal
          </h1>
          <p className="text-gray-300 text-center">
            Manage your business from one place
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full lg:w-1/2 bg-white flex items-center justify-center p-6 md:p-12"
      >
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#1A3C5E] flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-3xl">RE</span>
            </div>
            <h1 className="text-[#1A3C5E] text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
              Admin Portal
            </h1>
          </div>

          <h2 className="text-3xl font-bold text-[#1A3C5E] mb-2">Welcome Back</h2>
          <p className="text-gray-500 text-sm mb-8">Sign in to your admin account</p>

          <div className="h-px bg-gray-200 mb-8" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full h-[52px] px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent ${
                  error ? "border-[#E74C3C]" : "border-gray-300"
                }`}
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={`w-full h-[52px] px-4 pr-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent ${
                    error ? "border-[#E74C3C]" : "border-gray-300"
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[#E74C3C] text-sm mt-2"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-gray-300 text-[#C9A84C] focus:ring-[#C9A84C]"
                />
                <span className="text-sm text-gray-700">Remember Me</span>
              </label>
              <a href="#" className="text-sm text-[#C9A84C] hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] bg-[#1A3C5E] text-white font-semibold rounded-md hover:bg-[#0F2642] transition-colors"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Having trouble?{" "}
            <a href="mailto:support@realestate.com" className="text-[#C9A84C] hover:underline">
              Contact support@realestate.com
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
