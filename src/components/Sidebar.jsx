"use client";
import React from "react";
import { LuUpload } from "react-icons/lu";
import statsReport from "@/assets/stats_report.svg";
import SideButton from "./shared/SideButton";
import Image from "next/image";
import useStore from "@/zustand/useStore";
import { useRouter } from "next/navigation";

const Sidebar = () => {
  const { activeTab, setActiveTab } = useStore();
  const router = useRouter();

  return (
    <div className="w-60 2xl:w-80 h-screen bg-primary flex flex-col gap-6 px-6 pt-6 fixed left-0 top-20">
      <SideButton
        text={"Reports"}
        bgColor={activeTab === "reports" ? "var(--quaternary)" : ""}
        onClick={() => {
          setActiveTab("reports");
          router.push("/");
        }}
      >
        <Image src={statsReport} alt="Stats Report" className="w-7 h-7" />
      </SideButton>
      <SideButton
        text="Upload Report"
        bgColor={activeTab === "upload" ? "var(--quaternary)" : ""}
        onClick={() => {
          setActiveTab("upload");
          router.push("/upload-report");
        }}
      >
        <LuUpload size={24} className="text-white" />
      </SideButton>
    </div>
  );
};

export default Sidebar;
