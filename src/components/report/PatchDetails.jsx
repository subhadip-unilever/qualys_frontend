"use client";
import React, { useState } from "react";
import { LuCircleCheckBig } from "react-icons/lu";
import { PiWarning } from "react-icons/pi";
import { BsUpload } from "react-icons/bs";
import SideButton from "../shared/SideButton";
import { LiaSave } from "react-icons/lia";

const PatchDetails = ({ showDetails, cve }) => {
  const [openAutoPatch, setOpenAutoPatch] = useState(false);

  return (
    <div
      className={`overflow-hidden transition-all duration-500 ease-in-out ${
        showDetails ? "max-h-42" : "max-h-0"
      }`}
    >
      <div
        className={`grid grid-cols-2 gap-8 mt-4 transition-all duration-300 ease-in-out ${
          showDetails ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="text-sm">
          <h3 className="mb-2 text-sm font-semibold">Auto-discovered Patch</h3>
          {cve.patchFound ? (
            <div
              onClick={(e) => {
                e.stopPropagation();
                setOpenAutoPatch(true);
              }}
              className="bg-[rgba(37,165,88,0.2)] text-[#08FF00] flex items-center p-3 rounded cursor-pointer"
            >
              <LuCircleCheckBig className="mr-2" />
              <span className="underline">View patch details</span>
            </div>
          ) : (
            <div className="bg-[rgba(250,181,0,0.2)] text-[#FFD638] flex items-center p-3 rounded">
              <PiWarning className="mr-2" />
              <span>No automatic patch found</span>
            </div>
          )}
          {openAutoPatch && (
            <div className="bg-completed text-primary p-4 mt-2 rounded text-xs">
              Auto-discovered patch details modal or section
            </div>
          )}
        </div>
        <div className="text-sm">
          <h3 className="mb-2 font-semibold">Upload Manual Patch</h3>
          <div className="flex gap-3">
            <label
              onClick={(e) => e.stopPropagation()}
              htmlFor="patch"
              className="cursor-pointer w-[80%]"
            >
              <div className="border border-[rgba(255,255,255,0.1)] h-11 flex items-center justify-between rounded-md">
                <div className="w-[80%]">
                  <span className="p-3 text-card-label">Upload patch</span>
                </div>
                <input type="file" className="hidden" id="patch" />
                <div className="bg-[#334155] aspect-square w-11.5 border border-[rgba(255,255,255,0.1)] flex justify-center items-center rounded-md">
                  <BsUpload className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </label>

            <SideButton
              text={"Save"}
              onClick={(e) => e.stopPropagation()}
              className="w-[20%] col-span-2 bg-quaternary text-secondary rounded-md cursor-pointer"
            >
              <LiaSave className="text-white w-5 h-5" />
            </SideButton>
          </div>
          <div className="flex justify-end mt-5">
            <SideButton
              text={"Approve Patch"}
              className={"border-none px-3 py-2"}
              bgColor={"var(--completed)"}
            ></SideButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatchDetails;
