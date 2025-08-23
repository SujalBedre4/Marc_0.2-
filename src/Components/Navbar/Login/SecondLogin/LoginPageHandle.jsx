import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import debounce from "lodash.debounce";
import LoginForm from "./Static/LoginForm";
import SignupForm from "./Static/SignUpFrom";

const LoginSignupSystem = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Debounced email validation
  const debouncedEmailValidation = useCallback(
    debounce(async (email) => {
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email.trim())) {
        setErrors((prev) => ({
          ...prev,
          email: "Please enter a valid email address.",
        }));
        return;
      }

      try {
        const response = await axios.post(`${API_BASE_URL}/api/auth/validate`, {
          email,
        });
        // Clear email error if validation succeeds
        setErrors((prev) => ({
          ...prev,
          email: "",
        }));
        console.log("Email validation successful:", response.data);
      } catch (error) {
        setErrors((prev) => ({
          ...prev,
          email:
            error.response?.data?.message ||
            "Email is already in use or invalid.",
        }));
      }
    }, 500),
    [API_BASE_URL]
  );

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedEmailValidation.cancel();
    };
  }, [debouncedEmailValidation]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear errors for the current field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    // Trigger debounced email validation
    if (name === "email") {
      debouncedEmailValidation(value);
    }
  };

  // const validateForm = () => {
  //   const newErrors = {};
  //   if (!formData.email.trim()) {
  //     newErrors.email = "Email is required.";
  //   } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
  //     newErrors.email = "Please enter a valid email address.";
  //   }

  //   if (!formData.password) {
  //     newErrors.password = "Password is required.";
  //   } else if (formData.password.length < 6) {
  //     newErrors.password = "Password must be at least 6 characters.";
  //   }

  //   if (window.location.pathname === "/signup") {
  //     if (!formData.firstName.trim()) {
  //       newErrors.firstName = "Full name is required.";
  //     } else if (formData.firstName.trim().length < 2) {
  //       newErrors.firstName = "Full name must be at least 2 characters.";
  //     }

  //     if (!formData.confirmPassword) {
  //       newErrors.confirmPassword = "Please confirm your password.";
  //     } else if (formData.password !== formData.confirmPassword) {
  //       newErrors.confirmPassword = "Passwords do not match.";
  //     }
  //   }

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    if (window.location.pathname === "/signup") {
      if (!formData.firstName.trim()) {
        newErrors.firstName = "First name is required.";
      } else if (formData.firstName.trim().length < 2) {
        newErrors.firstName = "First name must be at least 2 characters.";
      }
      if (!formData.lastName.trim()) {
        newErrors.lastName = "Last name is required.";
      } else if (formData.lastName.trim().length < 2) {
        newErrors.lastName = "Last name must be at least 2 characters.";
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password.";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const resetForm = () => {
  //   setFormData({
  //     email: "",
  //     password: "",
  //     confirmPassword: "",
  //     firstName: "",
  //   });
  //   setErrors({});
  //   setSuccessMessage("");
  // };

  const resetForm = () => {
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "", // Reset lastName
    });
    setErrors({});
    setSuccessMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    const endpoint =
      window.location.pathname === "/signup" ? "signup" : "login";
    const successRedirect = endpoint === "signup" ? "/login" : "/";

    axios
      .post(`${API_BASE_URL}/api/auth/${endpoint}`, formData)
      .then((response) => {
        console.log(`${endpoint} successful:`, response.data);
        setSuccessMessage(
          endpoint === "signup"
            ? "Signup successful! Redirecting to login..."
            : "Login successful!"
        );
        setTimeout(() => {
          setSuccessMessage("");
          navigate(successRedirect);
          resetForm();
        }, 3000);
      })
      .catch((error) => {
        console.error(
          `${endpoint} failed:`,
          error.response?.data?.message || error.message
        );
        setErrors({
          general:
            error.response?.data?.message ||
            (endpoint === "signup"
              ? "Signup failed. Please try again."
              : "Invalid email or password. Please try again."),
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSuccessMessage("Google login successful!");
      setTimeout(() => setSuccessMessage(""), 5000);
      setIsLoading(false);
    }, 1500);
  };

  const switchPage = (page) => {
    resetForm();
    setShowPassword(false);
    navigate(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      {/* <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-3xl"></div> */}
      <div className="relative z-10">
        {window.location.pathname === "/login" ? (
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
