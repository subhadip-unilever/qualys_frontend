import SideButton from "@/components/shared/SideButton";
import React from "react";
import { BsUpload } from "react-icons/bs";

const UploadReport = () => {
  return (
    <div className="pl-60 pt-30 2xl:pt-20 2xl:pl-80 bg-tertiary min-h-screen">
      <div className="w-[85%] xl:w-[60%] pb-16 mx-auto text-secondary">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-semibold mb-4 text-center text-[26px]">
            Upload VAPT Report
          </h1>
          <p className="text-xs -mt-3">
            Upload vulnerability assessment and penetration testing reports for
            processing
          </p>
        </div>

        {/* Report Configuration */}
        <div className="border border-primary rounded-2xl p-8 mb-8 shadow-lg">
          <h2 className="text-xl font-semibold mb-1">Report Configuration</h2>
          <p className="text-card-label mb-6 text-xs">
            Provide basic information about the VAPT report
          </p>

          <label className="block font-medium mb-3 text-sm">Report Name*</label>

          <input
            type="text"
            placeholder="Report Name"
            className="w-full bg-primary text-secondary px-5 py-4 rounded-lg outline-none border-primary transition"
          />
        </div>

        {/* File Upload */}
        <div className="border border-primary rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-1">File Upload</h2>
          <p className="text-xs mb-6 text-card-label">
            Drag and drop VAPT report files or click to browse
          </p>

          {/* Dropzone */}
          <label
            htmlFor="report-upload"
            className="bg-primary border border-dashed border-white/20 rounded-xl py-16 flex flex-col items-center justify-center text-center"
          >
            <div className="w-14 h-14 bg-completed rounded-full flex items-center justify-center mb-6">
              <BsUpload className="w-5 h-5" />
            </div>

            <input id="report-upload" type="file" className="hidden" />

            <p className="text-white font-semibold mb-2">
              Drag & drop files here, or click to select
            </p>
            <p className="text-card-label  text-xs">
              Supports .xlsx, .xls, .csv, .xml files up to 50MB
            </p>
          </label>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between mt-6">
          <SideButton
            text={"Cancel"}
            bgColor={"var(--failed)"}
            className={"border-none px-6"}
          ></SideButton>
          <SideButton
            text={"View Report"}
            bgColor={"var(--quaternary)"}
            className={"border-none px-6"}
          ></SideButton>
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
