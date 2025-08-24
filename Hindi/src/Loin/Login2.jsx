import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login2() {
  const [signData, setsignData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setsignData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = signData;

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const url = `${import.meta.env.VITE_API_URL}/api/Login`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signData)
      });

      const result = await res.json();
      const { success, message, jwtToken, username, role, permissions } = result;

      if (success) {
        toast.success(message || "Login successful");

        // ✅ Safe saving to localStorage
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("loggedInUser", username || result.name);
        localStorage.setItem("userRole", role);
        localStorage.setItem("permissions", JSON.stringify(permissions || []));

        setTimeout(() => {
          navigate("/Admin450");
        }, 1000);
      } else {
        toast.error(message || "Login failed");
      }
    } catch (err) {
      toast.error("Error: " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={signData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              value={signData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Login
          </button>

          <p className="text-center text-sm mt-4">
            Don't have an account?{" "}
            <a href="/login" className="text-blue-600 font-semibold hover:underline">
              Sign Up
            </a>
          </p>
        </form>

        <ToastContainer position="top-center" />
      </div>
    </div>
  );
}

export default Login2;
