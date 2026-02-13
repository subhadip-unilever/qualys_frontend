import React, { useState } from "react";
import getSeverityColor from "../utils/getSeverityColor";
import { PiCaretDown } from "react-icons/pi";
import NonProdVMList from "./NonProdVMList";
import ProdVMList from "./ProdVMList";

const ProdVM = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="mt-10 flex flex-col gap-6">
      {prodVMs.map((vm, index) => (
        <div
          key={index}
          className="border-b border-[#334155] flex flex-col gap-2 pb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-secondary font-semibold text-lg">
                {vm.cveId}
              </h2>
              <div
                style={{
                  backgroundColor: getSeverityColor(vm.severity),
                  border: `1px solid ${getSeverityColor(vm.severity)}`,
                }}
                className="rounded-3xl px-3 py-1 text-xs flex justify-center items-center"
              >
                {vm.severity}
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
          <div className="mt-1">
            <span className="text-sm">{vm.os}</span> -{" "}
            <span>Owner: {vm.owner}</span>
            <div className="flex items-center gap-8 text-card-label text-xs mt-2">
              <span>Application: {vm.application}</span>
              <span>Affected VMs : {vm.affectedVMs}</span>
            </div>
          </div>
          {/* VM Executions List */}
          <ProdVMList vmExecutions={vm.vmExecutions} />
        </div>
      ))}
    </div>
  );
};

const prodVMs = [
  {
    cveId: "CVE-2024-5678",
    severity: "High",
    os: "Ubuntu 20.04",
    owner: "Frontend Team",
    application: "Apache HTTP Server",
    affectedVMs: 4,
    expanded: true,
    vmExecutions: [
      {
        vmId: "VMS-2024-1234",
        status: "completed",
        actions: {
          canRun: true,
          canRetry: false,
        },
        emailApprove: false,
      },
      {
        vmId: "VMS-2024-1234",
        status: "in-progress",
        actions: {
          canRun: false,
          canRetry: false,
        },
        emailApprove: true,
      },
      {
        vmId: "VMS-2024-1234",
        status: "failed",
        actions: {
          canRun: false,
          canRetry: true,
        },
        emailApprove: false,
      },
      {
        vmId: "VMS-2024-1234",
        status: "queued",
        actions: {
          canRun: true,
          canRetry: false,
        },
        emailApprove: true,
      },
    ],
  },
  {
    cveId: "CVE-2024-5678",
    severity: "Medium",
    os: "Ubuntu 20.04",
    owner: "Frontend Team",
    application: "Apache HTTP Server",
    affectedVMs: 4,
    expanded: false,
    vmExecutions: [
      {
        vmId: "VMS-2024-1234",
        status: "completed",
        actions: {
          canRun: true,
          canRetry: false,
        },
      },
      {
        vmId: "VMS-2024-1234",
        status: "in-progress",
        actions: {
          canRun: false,
          canRetry: false,
        },
      },
      {
        vmId: "VMS-2024-1234",
        status: "failed",
        actions: {
          canRun: false,
          canRetry: true,
        },
      },
      {
        vmId: "VMS-2024-1234",
        status: "queued",
        actions: {
          canRun: true,
          canRetry: false,
        },
      },
    ],
  },
];

export default ProdVM;
