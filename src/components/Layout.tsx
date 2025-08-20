import React from "react";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <div className="mobile-container">
        {children}
      </div>
    </div>
  );
};

export default Layout;
