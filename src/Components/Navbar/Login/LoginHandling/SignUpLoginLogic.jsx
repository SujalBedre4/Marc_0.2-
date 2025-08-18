import React, { useState } from "react";
import axios from "axios";
import LoginForm from "./LoginPageHandle";
import SignupForm from "./SignUpFormLayOut";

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
        axios
          .post("/api/signup", formData)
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
