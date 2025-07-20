import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setSuccessMessage(true);
    setFormData({
      name: "",
      email: "",
      message: "",
    });
    setTimeout(() => {
      setSuccessMessage(false);
    }, 5000);
    console.log("Form submitted:", formData);
  };

  const openLocation = () => {
    const address = "123 Main Street, Downtown District, New York, NY 10001";
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`;
    window.open(url, "_blank");
  };

  const callStore = () => {
    window.location.href = "tel:+15551234567";
  };

  const sendEmail = () => {
    window.location.href = "mailto:info@ourstore.com";
  };

  return (
    <div className="contact-section p-5 max-w-3xl mx-auto my-10">
      <div className="section-title text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-700 mb-2.5">
          Get In Touch
        </h2>
        <p className="text-lg text-gray-600">
          We'd love to hear from you. Send us a message and we'll respond as
          soon as possible.
        </p>
      </div>
      <div className="cards-container grid grid-cols-1 md:grid-cols-2 gap-6 dino">
        {/* Visit our Store */}
        <div className="card store-info p-6 bg-gray-100 rounded-lg shadow-lg transform transition-transform duration-300 hover:-translate-y-2.5 hover:shadow-2xl dinol">
          <h3 className="flex items-center text-xl font-bold mb-4 bottle">
            <svg className="icon w-6 h-6 mr-2.5" viewBox="0 0 24 24">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                fill="currentColor"
              />
            </svg>
            Visit Our Store
          </h3>
          <div
            className="map-container mb-5 bg-gray-300 h-40 flex items-center justify-center rounded-lg cursor-pointer "
            onClick={openLocation}
          >
            <div className="udgir">
              <div className="text-center text-white dinol-map">
                <svg
                  className="w-10 h-10 mx-auto"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>inStyle Tailor, Udgir, Maharashtra</span>
              </div>
            </div>
          </div>
          <div className="contact-info flex flex-col gap-3.75 dinol-add">
            <div
              className="contact-item flex items-center p-2.5 bg-white rounded-lg shadow cursor-pointer hover:bg-gray-100"
              onClick={callStore}
            >
              <svg
                className="icon w-6 h-6 mr-2.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <div>
                <strong>Phone:</strong>
                <br />
                <span>+91 7588676732</span>
              </div>
            </div>
            <div
              className="contact-item flex items-center p-2.5 bg-white rounded-lg shadow cursor-pointer hover:bg-gray-100"
              onClick={sendEmail}
            >
              <svg
                className="icon w-6 h-6 mr-2.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <div>
                <strong>Email:</strong>
                <br />
                <span>info@ourstore.com</span>
              </div>
            </div>
          </div>
        </div>
        {/* Send message */}
        <div className="card contact-form p-6 bg-gray-100 rounded-lg shadow-lg transform transition-transform duration-300 hover:-translate-y-2.5 hover:shadow-2xl dinor">
          <h3 className="flex items-center text-xl font-bold mb-4 bottle">
            <svg
              className="icon w-6 h-6 mr-2.5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            Send Message
          </h3>
          {successMessage && (
            <div className="success-message p-2.5 mb-5 text-green-600 border border-green-600 rounded bg-green-50 text-center">
              Message sent successfully! We'll get back to you soon.
            </div>
          )}
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="for-768">
              <div className="form-group mb-5 dinor-form-name-div">
                <label
                  htmlFor="name"
                  className="block mb-1.25 font-bold dinor-form-name"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 border rounded-lg dinor-name"
                />
              </div>
              <div className="form-group mb-5">
                <label
                  htmlFor="email"
                  className="block mb-1.25 font-bold dinor-form-name"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-2.5 border rounded-lg dinor-name"
                />
              </div>
            </div>

            <div className="form-group mb-5">
              <label htmlFor="message" className="block mb-1.25 font-bold ">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                required
                className="w-full p-2.5 border rounded-lg h-32 resize-y dinor-message"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full footer-custom-button text-white p-2 rounded-4xl hover:bg-opacity-90"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
