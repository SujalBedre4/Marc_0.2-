import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Nav/Navbar";
import Footer from "./Components/Footer/Footer/Footer";
// import Home from "./Components/Home/Home"; // Example component for the home page
// import About from "./Components/About/About"; // Example component for the about page
// import Products from "./Components/Products/Products"; // Example component for the products page
// import Customize from "./Components/Customize/Customize"; // Example component for the customize page
// import Contact from "./Components/Contact/Contact"; // Example component for the contact page
import Products from "./Components/Products/Cards/Cards"
import ContactUs from "./Components/Footer/Contact/ContactUs";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/* <main className="flex-grow"> */}
        {/* <Routes> */}
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/products" element={<Products />} /> */}
        {/* <Route path="/customize" element={<Customize />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
        {/* </Routes> */}
        {/* </main> */}
        <Products />
        <ContactUs />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
