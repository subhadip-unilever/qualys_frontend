"use client";
import ReportCard from "@/components/ReportCard";
import PageWrapper from "@/components/shared/PageWrapper";
import SideButton from "@/components/shared/SideButton";
import { useRouter } from "next/navigation";
import { LuUpload } from "react-icons/lu";

export default function Home() {
  const router = useRouter();

  return (
    <PageWrapper>
      <div className="flex mx-5 py-8 justify-between border-b border-primary">
        <div>
          <h1 className="text-2xl text-secondary font-semibold">
            VAPT Reports
          </h1>
          <p className="text-card-label md:w-[60%] lg:w-full">
            Manage vulnerability assessment and penetration testing reports
          </p>
        </div>
        <SideButton
          text={"Upload New Report"}
          bgColor="var(--quaternary)"
          className={"py-0 gap-2 h-12 text-sm"}
          onClick={() => {
            router.push("/upload-report");
          }}
        >
          <LuUpload className="text-white w-5 h-5" />
        </SideButton>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7 gap-4 p-4">
        {securityAssessments.map((assessment) => (
          <ReportCard key={assessment.id} assessment={assessment} />
        ))}
      </div>
    </PageWrapper>
  );
}

export const securityAssessments = [
  {
    id: 1,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "3hr ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 2,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 3,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 4,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 5,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 6,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 7,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 8,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 9,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
  {
    id: 10,
    title: "Q4 2024 Security Assessment",
    lastUpdated: "1 Day ago",
    status: "In Progress",
    totalVulnerabilities: 156,
    severityBreakdown: {
      critical: 8,
      high: 23,
      medium: 67,
      low: 58,
    },
    actions: {
      viewDetails: true,
    },
  },
];
