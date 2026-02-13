import React from "react";
import { IoPlayOutline } from "react-icons/io5";
import { LiaRedoAltSolid } from "react-icons/lia";

const NonProdVMList = ({ vmExecutions }) => {
  return (
    <div className="mt-4 flex flex-col gap-3">
      {vmExecutions.map((execution, execIndex) => (
        <div
          key={execIndex}
          className="flex items-center justify-between bg-[#334155] p-3 rounded-lg"
        >
          <div>
            <span className="text-sm text-card-label">{execution.vmId}</span>
          </div>
          <div className="flex items-center gap-4">
            <span
              className={`text-sm font-semibold px-3 py-1 rounded-2xl ${
                execution.status === "completed"
                  ? "bg-completed"
                  : execution.status === "in-progress"
                    ? "bg-inprogress"
                    : execution.status === "failed"
                      ? "bg-failed"
                      : "bg-queued"
              }`}
            >
              {execution.status}
            </span>
            <div className="flex items-center gap-4">
              <button
                className={`border border-[rgba(255,255,255,0.2)] p-0.75 cursor-pointer rounded-xs ${execution.status !== "failed" ? "text-white opacity-100" : "opacity-20"}`}
              >
                <IoPlayOutline className="w-5 h-5" />
              </button>
              <button
                className={`border border-[rgba(255,255,255,0.2)] p-0.75 cursor-pointer rounded-xs ${execution.status === "failed" ? "text-white opacity-100" : "opacity-20"}`}
              >
                <LiaRedoAltSolid className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NonProdVMList;
