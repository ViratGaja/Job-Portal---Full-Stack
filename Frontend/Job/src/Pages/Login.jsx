import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import InputField from "../components/common/InputField";

const Login = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const switchMode = (registerMode) => {
    setIsRegister(registerMode);
    setError("");
    setSuccess("");
    setFormData({ username: "", email: "", password: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        await axiosInstance.post("auth/register/", formData);
        switchMode(false);
        setSuccess("Account created successfully! Please log in.");
        
      } else {
        const res = await axiosInstance.post("auth/login/", {
          username: formData.username,
          password: formData.password,
        });
        localStorage.setItem("access_token", res.data.access);
        localStorage.setItem("refresh_token", res.data.refresh);
        localStorage.setItem("username", res.data.username);
        localStorage.setItem("is_staff", res.data.is_staff); // "true" or "false"

        navigate("/dashboard");
      }
    } catch (err) {
      const data = err.response?.data;
      if (data?.detail) {
        setError(data.detail);
      } else if (data?.username) {
        setError(`Username: ${data.username[0]}`);
      } else if (data?.password) {
        setError(`Password: ${data.password[0]}`);
      } else {
        setError("Something went wrong. Please check your details.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {isRegister ? "Create an account" : "Welcome back"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isRegister
              ? "Register to manage and post jobs on your dashboard."
              : "Sign in to access your recruiter dashboard."}
          </p>
        </div>

        {/* Login / Register Toggle Tabs */}
        <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => switchMode(false)}
            className={`py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
              !isRegister
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode(true)}
            className={`py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
              isRegister
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Register
          </button>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <InputField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />

          {isRegister && (
            <InputField
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          )}

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            {loading
              ? isRegister
                ? "Creating account..."
                : "Signing in..."
              : isRegister
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
