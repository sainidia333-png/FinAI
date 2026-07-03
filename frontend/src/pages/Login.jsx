import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    setLoading(true);

try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      toast.success("Login Successful 🎉");

      navigate("/dashboard");
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error(
        error.response?.data?.message ||
          error.message
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">

          <h1 className="text-5xl mb-4">
            💰
          </h1>

          <h2 className="text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="text-gray-300 mt-2">
            Sign in to continue using FinAI
          </p>

        </div>

        <form onSubmit={loginUser}>

          <div className="mb-5">

            <label className="text-gray-200 text-sm">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>

          <div className="mb-6">

            <label className="text-gray-200 text-sm">
              Password
            </label>

            <div className="relative mt-2">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-300 px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-blue-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-300"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

          </div>

          <button
type="submit"
disabled={loading}
className="
w-full
py-3
rounded-xl
bg-gradient-to-r
from-blue-500
to-indigo-600
text-white
font-semibold
shadow-lg
transition-all
duration-300
hover:scale-105
disabled:opacity-50
disabled:cursor-not-allowed
"
>

{loading ? "Signing In..." : "Sign In"}

</button>

        </form>

        <div className="text-center mt-8">

          <p className="text-gray-300">
            Don't have an account?
          </p>

          <button
            onClick={() => navigate("/register")}
            className="mt-3 text-blue-300 hover:text-white font-semibold"
          >
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;