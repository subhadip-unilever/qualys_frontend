import React from "react";
import unilever_logo from "@/assets/unilever.svg";
import Image from "next/image";

const User = () => {
  return (
    <div className="flex items-center sm:gap-4">
      <div className="flex flex-col items-end sm:text-sm 2xl:text-2xl">
        <span className="text-quinary font-semibold">Subhadip Das</span>
        <span className="text-card-label">subhadip.das@unilever.com</span>
      </div>
      <Image src={unilever_logo} alt="Unilever" />
    </div>
  );
};

export default User;
