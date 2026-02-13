import React from "react";

const PageWrapper = ({ children }) => {
  return (
    <div className="pl-60 pt-16 2xl:pt-20 2xl:pl-80 bg-tertiary min-h-screen">
      {children}
    </div>
  );
};

export default PageWrapper;
