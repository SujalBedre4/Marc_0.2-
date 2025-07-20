import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Footer.css"; // Ensure this includes your custom toast styles

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email) {
      setError("Email is required");
    } else if (!validateEmail(email)) {
      setError("Please enter a valid email address");
    } else {
      setError("");
      console.log("Subscribed with email:", email);
      setEmail("");
      toast.success("Successfully subscribed!", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  return (
    <div className="w-full md:w-1/2 lg:w-1/4 px-4 mb-8">
      <h2 className="text-xl footer-custom-title mb-4">Newsletter</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full p-2 mb-2 footer-custom-input border rounded-4xl bg-transparent"
        />
        {error && <p className="text-error-color text-sm mb-2">{error}</p>}
        <button
          type="submit"
          className="w-full footer-custom-button text-white p-2 rounded-4xl hover:bg-opacity-90"
        >
          Subscribe
        </button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Newsletter;
