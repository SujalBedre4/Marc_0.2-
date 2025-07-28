import React from "react";
import "./Footer.css";
import QuickLinks from "./QuickLinks";
import ContactUs from "./ContactUs";
import Newsletter from "./EmailSubscribe";
import AboutUs from "./AboutUs";
import Copyright from "./Copyright";


const Footer = () => {
  return (
    <footer className="max-w-screen text-white py-8 footer-custom-bg ">
      <div className="custom-container container mx-auto px-4">
        <div className="flex flex-wrap justify-around">
          {/* About Us Section */}
          <AboutUs />
          {/* Quick Links Section */}
          <QuickLinks />
          {/* Contact Us Section */}
          <ContactUs />
          {/* Email Subscription Section */}
          <Newsletter />
        </div>
        <Copyright />
      </div>
    </footer>
  );
};

export default Footer;
