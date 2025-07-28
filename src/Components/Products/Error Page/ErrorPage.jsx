import React from "react";
import {
  AlertTriangle,
  Home,
  ArrowLeft,
  Scissors,
  Shirt,
  Phone,
  Mail,
} from "lucide-react";
import "./ErrorPage.css";

const TailorErrorPage = () => {
  const handleGoHome = () => {
    // Navigate to home page
    window.location.href = "/";
    console.log("Navigating to home page");
  };

  const handleGoBack = () => {
    // Go back to previous page
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Header with tailor theme */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-6">
            <div className="logo-container p-4 rounded-full shadow-lg">
              <Scissors size={48} className="icon-header animate-pulse" />
            </div>
          </div>
          <h1 className="main-heading text-6xl font-bold mb-4">404</h1>
          <div className="flex justify-center items-center gap-2 mb-4">
            <AlertTriangle size={24} className="icon-error animate-bounce" />
            <h2 className="sub-heading text-2xl font-semibold">
              Page Not Found
            </h2>
          </div>
        </div>
        {/* Error message with tailor theme */}
        <div className="error-message-container rounded-lg p-8 shadow-lg mb-8 border-l-4">
          <div className="flex items-start gap-4 mb-6">
            <Shirt size={32} className="icon-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="error-title text-xl font-semibold mb-3">
                Oops! This page seems to have been mis-measured
              </h3>
              <p className="error-description text-lg leading-relaxed mb-4">
                The page you're seeking seems to be missing, but just like a
                finely tailored suit, we're here to ensure every detail is
                perfect and assist you in finding exactly what you need.
              </p>
              <p className="error-subdescription text-base">
                We specialize in tailored suits, alterations, and premium
                menswear to ensure you find the perfect fit.
              </p>
            </div>
          </div>
        </div>
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 ">
          <button
            onClick={handleGoHome}
            className="btn-primary flex items-center gap-3 px-8 py-4 rounded-lg font-semibold text-white transform hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50 w-full sm:w-auto justify-center"
          >
            <Home size={20} />
            Return to Homepage
          </button>
          <button
            onClick={handleGoBack}
            className="btn-secondary flex items-center gap-3 px-8 py-4 rounded-lg font-semibold transform w-full sm:w-auto justify-center"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-1 mb-8 place-items-center">
          <button
            onClick={() => (window.location.href = "/products")}
            className="p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-md group"
          >
            <Shirt
              size={24}
              className="icon-primary mx-auto mb-2 group-hover:scale-110 transition-transform"
            />
            <p
              className="text-sm font-medium"
              style={{ color: "var(--nav-text-color)" }}
            >
              View Suits
            </p>
          </button>
          <button
            onClick={() => (window.location.href = "/customize")}
            className="p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-md group"
          >
            <Scissors
              size={24}
              className="icon-primary mx-auto mb-2 group-hover:scale-110 transition-transform"
            />
            <p
              className="text-sm font-medium"
              style={{ color: "var(--nav-text-color)" }}
            >
              Customize
            </p>
          </button>
        </div>
      </div>
      {/* Background decorative elements */}
      <div className="bg-decoration fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="bg-decoration-item-1 absolute top-1/4 left-1/4">
          <Scissors size={120} className="animate-tailor-pulse" />
        </div>
        <div className="bg-decoration-item-2 absolute bottom-1/4 right-1/4">
          <Shirt size={100} className="animate-scissors-bounce" />
        </div>
      </div>
    </div>
  );
};

export default TailorErrorPage;
