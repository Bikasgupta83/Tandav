//pages/Login.jsx

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        // Clear old tokens and store new user's JWT
        localStorage.removeItem("token");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Navigate to editor
        navigate("/editor");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Server connection error. Is the backend running?");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back to Tandav</h2>
        <p className="text-xs text-gray-500 mb-6">Log in to manage your storefront configurations</p>

        {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs text-red-600">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-orange-600 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-orange-700 transition cursor-pointer"
          >
            Log In
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-gray-500">
          Don't have a storefront account?{" "}
          <Link to="/signup" className="font-semibold text-orange-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;