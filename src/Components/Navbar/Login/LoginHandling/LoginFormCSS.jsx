import React, { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";

// SuccessMessage component
const SuccessMessage = ({ message }) => (
  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm animate-pulse">
    {message}
  </div>
);

// LoginForm component
const LoginForm = ({
  formData,
  errors,
  isLoading,
  showPassword,
  successMessage,
  handleInputChange,
  handleSubmit,
  handleGoogleLogin,
  setShowPassword,
  switchPage,
}) => (
  <div className="w-full max-w-md mx-auto">
    <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#151927] to-[#363946] mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-[#151927] mb-2">Welcome Back</h2>
        <p className="text-[#363946]">Sign in to your account</p>
      </div>
      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
          {successMessage}
        </div>
      )}
      {errors.general && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-[#e74c3c] text-sm">
          {errors.general}
        </div>
      )}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.email ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Enter your email"
            />
          </div>
          {errors.email && (
            <p className="text-[#e74c3c] text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.password ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#363946] hover:text-[#151927]"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-[#e74c3c] text-sm mt-1">{errors.password}</p>
          )}
        </div>
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-[#151927] shadow-sm focus:ring-[#151927]"
            />
            <span className="ml-2 text-sm text-[#363946]">Remember me</span>
          </label>
          <a href="#" className="text-sm text-[#151927] hover:text-[#5a5c68]">
            Forgot password?
          </a>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-[#151927] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#363946] focus:outline-none focus:ring-2 focus:ring-[#151927] focus:ring-offset-2 transform hover:scale-[1.05] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </div>
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[#363946]">
              Or continue with
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full mt-4 bg-white border border-gray-300 text-[#363946] py-3 px-4 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#151927] focus:ring-offset-2 transform hover:scale-[1.05] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {isLoading ? "Connecting..." : "Continue with Google"}
        </button>
      </div>
      <p className="mt-8 text-center text-sm text-[#363946]">
        Don't have an account?{" "}
        <button
          type="button"
          onClick={() => switchPage("signup")}
          className="text-[#151927] hover:text-[#5a5c68] font-medium"
        >
          Sign up
        </button>
      </p>
    </div>
  </div>
);

// SignupForm component
const SignupForm = ({
  formData,
  errors,
  isLoading,
  showPassword,
  successMessage,
  handleInputChange,
  handleSubmit,
  handleGoogleLogin,
  setShowPassword,
  switchPage,
}) => (
  <div className="w-full max-w-md mx-auto">
    <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#151927] to-[#363946] mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-[#151927] mb-1">
          Create Account
        </h2>
        <p className="text-[#363946]">Join us today</p>
      </div>
      {successMessage && (
        <SuccessMessage message="Account created successfully! Redirecting to login..." />
      )}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Full Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.fullName ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Enter your full name"
            />
          </div>
          {errors.fullName && (
            <p className="text-[#e74c3c] text-sm mt-1">{errors.fullName}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.email ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Enter your email"
            />
          </div>
          {errors.email && (
            <p className="text-[#e74c3c] text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.password ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Create a password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#363946] hover:text-[#151927]"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-[#e74c3c] text-sm mt-1">{errors.password}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#363946] mb-2">
            Confirm Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                errors.confirmPassword ? "border-[#e74c3c]" : "border-gray-300"
              }`}
              placeholder="Confirm your password"
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-[#e74c3c] text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            className="rounded border-gray-300 text-[#151927] shadow-sm focus:ring-[#151927]"
          />
          <span className="ml-2 text-sm text-[#363946]">
            I agree to the{" "}
            <a href="#" className="text-[#151927] hover:text-[#5a5c68]">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#151927] hover:text-[#5a5c68]">
              Privacy Policy
            </a>
          </span>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-[#151927] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#363946] focus:outline-none focus:ring-2 focus:ring-[#151927] focus:ring-offset-2 transform hover:scale-[1.05] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>
      </div>
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[#363946]">
              Or continue with
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full mt-4 bg-white border border-gray-300 text-[#363946] py-3 px-4 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#151927] focus:ring-offset-2 transform hover:scale-[1.05] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {isLoading ? "Connecting..." : "Continue with Google"}
        </button>
      </div>
      <p className="mt-8 text-center text-sm text-[#363946]">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => switchPage("login")}
          className="text-[#151927] hover:text-[#5a5c68] font-medium"
        >
          Sign in
        </button>
      </p>
    </div>
  </div>
);

// Main component
const LoginSignupSystem = () => {
  const [currentPage, setCurrentPage] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => {
      if (prev[name]) {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
      return prev;
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (currentPage === "signup") {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      } else if (formData.fullName.trim().length < 2) {
        newErrors.fullName = "Full name must be at least 2 characters";
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      fullName: "",
    });
    setErrors({});
    setSuccessMessage(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      if (currentPage === "login") {
        if (
          formData.email === "user@example.com" &&
          formData.password === "password123"
        ) {
          setSuccessMessage(true);
          resetForm();
          setTimeout(() => setSuccessMessage(false), 5000);
        } else {
          setErrors({
            general:
              "Invalid email or password. Try user@example.com / password123",
          });
        }
      } else {
        axios.post("/api/signup", formData)
          .then((response) => {
            console.log("Signup successful:", response.data);
            setSuccessMessage(true);
            setTimeout(() => {
              setSuccessMessage(false);
              setCurrentPage("login");
              resetForm();
            }, 3000);
          })
          .catch((error) => {
            console.error("Signup failed:", error);
            setErrors({ general: "Signup failed. Please try again." });
          });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSuccessMessage(true);
      setTimeout(() => setSuccessMessage(false), 5000);
      setIsLoading(false);
    }, 1500);
  };

  const switchPage = (page) => {
    setCurrentPage(page);
    resetForm();
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-3xl"></div>
      <div className="relative z-10">
        {currentPage === "login" ? (
          <LoginForm
            formData={formData}
            errors={errors}
            isLoading={isLoading}
            showPassword={showPassword}
            successMessage={successMessage}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            handleGoogleLogin={handleGoogleLogin}
            setShowPassword={setShowPassword}
            switchPage={switchPage}
          />
        ) : (
          <SignupForm
            formData={formData}
            errors={errors}
            isLoading={isLoading}
            showPassword={showPassword}
            successMessage={successMessage}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            handleGoogleLogin={handleGoogleLogin}
            setShowPassword={setShowPassword}
            switchPage={switchPage}
          />
        )}
      </div>
    </div>
  );
};

export default LoginSignupSystem;
