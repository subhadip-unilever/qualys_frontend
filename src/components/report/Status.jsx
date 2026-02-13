import Image from "next/image";
import React from "react";
import card_logo from "@/assets/card_logo.svg";

const Status = ({ data }) => {
  return (
    <div className="bg-primary mt-4 p-4 rounded-xl flex items-center justify-between">
      <div className="flex gap-3">
        <div className="bg-[#334155] w-12 h-12 rounded-lg flex items-center justify-center">
          <Image src={card_logo} alt="Card Logo" className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-secondary font-semibold text-lg xl:text-xl">
            {data?.title}
          </h1>
          <p className="text-sm text-card-label">
            Uploaded on 2024-12-15 • {data.totalVulnerabilities}
             vulnerabilities found
          </p>
        </div>
      </div>
      <div className="py-1 px-3 text-sm rounded-2xl bg-[#CA6407] text-secondary">
        {data.status}
      </div>
    </div>
  );
};

export default Status;
