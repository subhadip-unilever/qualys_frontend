"use client";
import React from "react";
import { securityAssessments } from "../page";
import { useSearchParams, useRouter } from "next/navigation";
import PageWrapper from "@/components/shared/PageWrapper";
import { IoIosArrowRoundBack } from "react-icons/io";
import Status from "@/components/report/Status";
import Tabs from "@/components/report/Tabs";
import SearchComponent from "@/components/report/SearchComponent";
import VulnerabilityList from "@/components/report/VulnerabilityList";
import useStore from "@/zustand/useStore";
import VMContainer from "@/components/VMDeployment/VMContainer";
import NonProdVM from "@/components/report/NonProdVM";
import ProdVM from "@/components/report/ProdVM";

const Report = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  const data = securityAssessments[id - 1];

  const { activeReportTab } = useStore();

  const RenderBody = (activeReportTab) => {
    switch (activeReportTab) {
      case "patches":
        return <VulnerabilityList cveList={data.cveList} />;
      case "non-production":
        return (
          <VMContainer
            heading={"Non Prod VM Deployment Management"}
            subHeading={"Monitor and control patch deployment across VM groups"}
          >
            <NonProdVM />
          </VMContainer>
        );
      case "production":
        return (
          <VMContainer
            heading={"Prod VM Deployment Management"}
            subHeading={"Monitor and control patch deployment across VM groups"}
          >
            <ProdVM />
          </VMContainer>
        );
      // Add cases for other tabs when implemented
      default:
        return null;
    }
  };

  return (
    <PageWrapper>
      <div className="px-4 py-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-secondary border border-card-label rounded px-3 lg:text-sm py-2 cursor-pointer"
        >
          <IoIosArrowRoundBack size={24} />
          <span>Back Reports</span>
        </button>
        <Status data={data} />
        <Tabs />
        <SearchComponent />
        {RenderBody(activeReportTab)}
      </div>
    </PageWrapper>
  );
};

export default Report;
