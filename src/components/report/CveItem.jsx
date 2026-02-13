import React, { useState } from "react";
import { PiCaretDown } from "react-icons/pi";
import PatchDetails from "./PatchDetails";
import getSeverityColor from "../utils/getSeverityColor";

const CveItem = ({ cve }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      className="border-b border-[#334155] flex flex-col gap-2 pb-4"
      onClick={(e) => {
        setShowDetails(!showDetails);
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-secondary font-semibold text-lg">{cve.id}</h2>
          <div
            style={{
              backgroundColor: getSeverityColor(cve.severity),
              border: `1px solid ${getSeverityColor(cve.severity)}`,
            }}
            className="rounded-3xl px-3 py-1 text-xs flex justify-center items-center"
          >
            {cve.severity}
          </div>
        </div>
        <PiCaretDown
          className={`w-5 h-5 transition-all duration-300 ease-in-out ${
            showDetails
              ? "rotate-180 scale-105 opacity-100"
              : "rotate-0 scale-100 opacity-80"
          }`}
        />
      </div>
      <p className="text-sm">{cve.title}</p>
      <div className="flex items-center gap-3 text-sm text-card-label">
        <div>
          <span>Application: </span>
          <span>{cve.application}</span>
        </div>
        <div>
          <span>Affected VMs: </span>
          <span>{cve.affectedVMs}</span>
        </div>
      </div>

      {/* Patch details section */}
      <PatchDetails showDetails={showDetails} cve={cve} />
    </div>
  );
};

export default CveItem;
