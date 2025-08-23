import React from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import zxcvbn from "zxcvbn";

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
}) => {
  // Function to calculate password strength
  const getPasswordStrength = (password) => {
    if (!password) return { score: 0, feedback: {} };
    const result = zxcvbn(password);
    return result;
  };

  const passwordStrength = getPasswordStrength(formData.password);

  // Function to get color based on password strength score
  const getStrengthColor = (score) => {
    const colors = [
      "bg-red-500",
      "bg-orange-500",
      "bg-yellow-500",
      "bg-green-500",
      "bg-green-700",
    ];
    return colors[score] || "bg-gray-300";
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#151927] to-[#363946] mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[#151927] mb-2">
            Welcome Back
          </h2>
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
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#363946] mb-2"
            >
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                  errors.email ? "border-[#e74c3c]" : "border-gray-300"
                }`}
                placeholder="Enter your email"
                aria-describedby={errors.email ? "email-error" : undefined}
              />
            </div>
            {errors.email && (
              <p id="email-error" className="text-[#e74c3c] text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#363946] mb-2"
            >
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                  errors.password ? "border-[#e74c3c]" : "border-gray-300"
                }`}
                placeholder="Enter your password"
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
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
              <p id="password-error" className="text-[#e74c3c] text-sm mt-1">
                {errors.password}
              </p>
            )}
            {/* Password Strength Meter */}
            {formData.password && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-[#363946] mb-1">
                  <span>Weak</span>
                  <span>Strong</span>
                </div>
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getStrengthColor(
                      passwordStrength.score
                    )} rounded-full`}
                    style={{ width: `${(passwordStrength.score + 1) * 20}%` }}
                  />
                </div>
                {passwordStrength.feedback.warning && (
                  <p className="text-xs text-[#e74c3c] mt-1">
                    {passwordStrength.feedback.warning}
                  </p>
                )}
                {passwordStrength.feedback.suggestions.length > 0 && (
                  <p className="text-xs text-[#363946] mt-1">
                    {passwordStrength.feedback.suggestions[0]}
                  </p>
                )}
              </div>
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
            onClick={() => switchPage("/signup")}
            className="text-[#151927] hover:text-[#5a5c68] font-medium"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
