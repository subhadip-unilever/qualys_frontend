import useStore from "@/zustand/useStore";
import React from "react";

const Tabs = () => {
  const { activeReportTab, setActiveReportTab } = useStore();

  const tabs = [
    { label: "Patches Discovery", value: "patches" },
    { label: "Non-Production", value: "non-production" },
    { label: "Production", value: "production" },
  ];

  return (
    <div className="mt-7 flex items-center gap-6">
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => setActiveReportTab(tab.value)}
          className={`px-4 py-2 rounded-md ${
            activeReportTab === tab.value ? "bg-quaternary" : "bg-[#334155]"
          } text-secondary font-semibold text-sm transition-bg duration-200 cursor-pointer`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
