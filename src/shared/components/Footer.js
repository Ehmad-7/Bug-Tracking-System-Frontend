import React from "react";

const Footer = () => {
  return (
<footer className="w-full bg-gray-800 text-gray-200 py-6 mt-4 shadow-inner">
  <div className="container mx-auto px-4 text-center text-sm">
    &copy; {new Date().getFullYear()} BugTracker Inc. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;   