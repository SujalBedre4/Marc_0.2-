import { Copy } from "lucide-react";

const Copyright = () => {
  return (
    <>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center">
        <p className="footer-custom-text">
          &copy; {new Date().getFullYear()} Marc_0.2 | All rights reserved
        </p>
      </div>
    </>
  );
};

export default Copyright;
