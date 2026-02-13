import React from "react";
import { CiSearch } from "react-icons/ci";

const SearchComponent = () => {
  return (
    <div className="bg-primary border border-[rgba(255,255,255,0.1)] mt-7 rounded-md p-4">
      <div className="border border-[rgba(255,255,255,0.1)] rounded-md px-4 py-2 flex items-center gap-3">
        <CiSearch size={20} color="#ffd638" />
        <input
          type="text"
          placeholder="Search Vulnerabilities"
          className="outline-none text-sm w-full"
        />
      </div>
    </div>
  );
};

export default SearchComponent;
