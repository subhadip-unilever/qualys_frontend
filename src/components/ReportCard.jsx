import React from "react";
import card_logo from "@/assets/card_logo.svg";
import Image from "next/image";
import { LuEye } from "react-icons/lu";
import { useRouter } from "next/navigation";

const ReportCard = ({ assessment }) => {
  const router = useRouter();

  return (
    <div
      key={assessment.id}
      className="bg-primary p-4 flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(255,255,255,0.1)] hover:scale-[1.01] transition-scale duration-300"
    >
      <div className="flex flex-col gap-4">
        {/* title and logo */}
        <div className="flex gap-3">
          <div className="bg-[#334155] w-12 h-12 rounded-lg flex items-center justify-center">
            <Image src={card_logo} alt="Card Logo" className="w-7 h-7" />
          </div>
          <div className="w-[80%] ">
            <h2 className="font-semibold text-[15px] leading-4.5 text-secondary">
              {assessment.title}
            </h2>
            <span className="text-card-label text-xs">
              {assessment.lastUpdated}
            </span>
          </div>
        </div>

        {/* status and total vulnerabilities */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h2 className="text-card-label text-sm">Status</h2>
            <div className="py-1 px-3 font-semibold text-xs rounded-2xl bg-[#CA6407] text-secondary">
              {assessment.status}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <h2 className="text-card-label text-sm">Total Vulnerabilities</h2>
            <div className="text-secondary font-semibold text-[18px]">
              {assessment.totalVulnerabilities}
            </div>
          </div>
        </div>

        {/* Severity Breakdown */}
        <div className="bg-[#334155] p-3 rounded-xl font-semibold">
          <h1 className="text-secondary md:text-xs xl:text-[13px]">
            Severity Breakdown
          </h1>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {[
              {
                label: "Critical",
                count: assessment.severityBreakdown.critical,
                color: "#FF0000",
              },
              {
                label: "High",
                count: assessment.severityBreakdown.high,
                color: "#FF5500",
              },
              {
                label: "Medium",
                count: assessment.severityBreakdown.medium,
                color: "#FFB600",
              },
              {
                label: "Low",
                count: assessment.severityBreakdown.low,
                color: "#08FF00",
              },
            ].map(({ label, count, color }) => (
              <div
                key={label}
                className="flex justify-between items-center md:text-xs xl:text-[13px]"
              >
                <span style={{ color }}>{label}</span>
                <span className="text-secondary">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <button
        onClick={() => {
          router.push(`/report?id=${assessment.id}`);
        }}
        className="border border-[#334155] w-full py-2 text-secondary flex items-center justify-center gap-2 font-semibold md:text-sm xl:text-[14px] cursor-pointer rounded-md"
      >
        <LuEye /> <span>View Details</span>
      </button>
    </div>
  );
};
export default ReportCard;
