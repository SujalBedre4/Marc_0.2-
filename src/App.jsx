import { useState } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Navbar from "./Components/Navbar/Nav/Navbar";
import Footer from "./Components/Footer/Footer/Footer";
import Products from "./Components/Products/Cards/Cards";
import ContactUs from "./Components/Footer/Contact/ContactUs";
import ErrorPage from "./Components/Shared/Error Page/ErrorPage";
import LoginSignupSystem from "./Components/Navbar/Login/SecondLogin/LoginPageHandle";
import ProductDetails from "./Components/Products/SingleProductFetch/ProductDetails";
import ProductPage from "./Components/Products/ProductPage";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Products />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
  {
    path: "/login",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow mt-0 mb-2">
          <LoginSignupSystem />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
  {
    path: "/products/:id",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow mt-0 mb-2">
          <ProductDetails />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
  {
    path: "/products",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow mt-0 mb-2">
          <ProductPage />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
  {
    path: "/signup",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow mt-0 mb-2">
          <LoginSignupSystem />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
  {
    path: "*",
    element: (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <ErrorPage />
          <ContactUs />
        </div>
        <Footer />
      </div>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;