import React from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import zxcvbn from "zxcvbn";

const SuccessMessage = ({ message }) => (
  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm animate-pulse">
    {message}
  </div>
);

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
      "bg-red-500", // 0: Very weak
      "bg-orange-500", // 1: Weak
      "bg-yellow-500", // 2: Moderate
      "bg-green-500", // 3: Strong
      "bg-green-700", // 4: Very strong
    ];
    return colors[score] || "bg-gray-300";
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
        <div className="text-center mb-6">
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
          {/* <div className="flex items-center justify-between mb-4 gap-2">
            <div>
              <label className="block text-sm font-medium text-[#363946] mb-2">
                First Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                    errors.firstName ? "border-[#e74c3c]" : "border-gray-300"
                  }`}
                  placeholder="First Name"
                />
              </div>
              {errors.firstName && (
                <p className="text-[#e74c3c] text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#363946] mb-2">
                Last Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                    errors.lastName ? "border-[#e74c3c]" : "border-gray-300"
                  }`}
                  placeholder="Last Name"
                />
              </div>
              {errors.lastName && (
                <p className="text-[#e74c3c] text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div> */}
          <div className="flex items-center justify-between mb-4 gap-2">
            <div>
              <label className="block text-sm font-medium text-[#363946] mb-2">
                First Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
                <input
                  type="text"
                  name="firstName" // Fix: name should be firstName
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                    errors.firstName ? "border-[#e74c3c]" : "border-gray-300"
                  }`}
                  placeholder="First Name"
                />
              </div>
              {errors.firstName && (
                <p className="text-[#e74c3c] text-sm mt-1">
                  {errors.firstName}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#363946] mb-2">
                Last Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#363946] w-5 h-5" />
                <input
                  type="text"
                  name="lastName" // Fix: name should be lastName
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#151927] focus:border-transparent transition-all ${
                    errors.lastName ? "border-[#e74c3c]" : "border-gray-300"
                  }`}
                  placeholder="Last Name"
                />
              </div>
              {errors.lastName && (
                <p className="text-[#e74c3c] text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div className="mb-4">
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
          <div className="mb-4">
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
          <div className="mb-4">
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
                  errors.confirmPassword
                    ? "border-[#e74c3c]"
                    : "border-gray-300"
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
          <div className="flex items-center mb-4">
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
            onClick={() => switchPage("/login")}
            className="text-[#151927] hover:text-[#5a5c68] font-medium"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;
