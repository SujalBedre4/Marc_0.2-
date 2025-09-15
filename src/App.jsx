import { useState } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Navbar from "./Components/Navbar/Nav/Navbar";
import Footer from "./Components/Footer/Footer/Footer";
// import Home from "./Components/Home/Home"; // Example component for the home page
// import About from "./Components/About/About"; // Example component for the about page
// import Products from "./Components/Products/Products"; // Example component for the products page
// import Customize from "./Components/Customize/Customize"; // Example component for the customize page
// import Contact from "./Components/Contact/Contact"; // Example component for the contact page
import Products from "./Components/Products/Cards/Cards";
import ContactUs from "./Components/Footer/Contact/ContactUs";
import ErrorPage from "./Components/Shared/Error Page/ErrorPage";
import LoginSignupSystem from "./Components/Navbar/Login/SecondLogin/LoginPageHandle";
import ProductDetails from "./Components/Products/SingleProductFetch/ProductDetails";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            {/* flex-grow is the property of putting the Footer at the end of the page */}
            <Products />
            <ContactUs />
          </div>
          <Footer />
        </div>
      </>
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
      <>
        <div>
          <Navbar />
          <div className="flex-grow">
            <ErrorPage />
            <ContactUs />
          </div>
          <Footer />
        </div>
      </>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

// Reference code:
//  <div className="flex flex-col min-h-screen">
//   <Navbar />
//   {/* <main className="flex-grow"> */}
//   {/* <Routes> */}
//   {/* <Route path="/" element={<Home />} /> */}
//   {/* <Route path="/about" element={<About />} /> */}
//   {/* <Route path="/products" element={<Products />} /> */}
//   {/* <Route path="/customize" element={<Customize />} /> */}
//   {/* <Route path="/contact" element={<Contact />} /> */}
//   {/* </Routes> */}
//   {/* </main> */}
//   <Products />
//   <ContactUs />
//   <Footer />
// </div>
