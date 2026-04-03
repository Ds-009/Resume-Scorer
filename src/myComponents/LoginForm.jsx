import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const LoginForm = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username || !password) {
      alert("Please enter both username and password.");
      return;
    }

    navigate("/resume-analyzer");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-96 rounded-lg bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-black">Login</h2>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="mb-1 block font-semibold text-gray-700">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block font-semibold text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full rounded-md border px-4 py-2 pr-10 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute top-1/2 right-3 -translate-y-1/2 transform text-gray-600 hover:text-blue-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="mb-4 text-right">
            <Link to="/contact" className="text-sm text-blue-500 hover:underline">
              Need help signing in?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 py-2 text-white transition hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
