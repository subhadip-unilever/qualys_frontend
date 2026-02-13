import Image from "next/image";
import React from "react";
import vm_logo from "@/assets/vm.svg";

const VMContainer = ({ children, heading, subHeading }) => {
  return (
    <div className="bg-primary mt-7 p-6 rounded-xl">
      <div className="flex gap-3">
        <div className="bg-[#334155] w-12 h-12 rounded-lg flex items-center justify-center">
          <Image src={vm_logo} alt="Card Logo" className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-secondary font-semibold text-lg xl:text-xl">
            {heading}
          </h1>
          <p className="text-sm text-card-label">{subHeading}</p>
        </div>
      </div>
      {children}
    </div>
  );
};

export default VMContainer;
