import React from "react";
import { twMerge } from "tailwind-merge";

const SideButton = ({
  children,
  text,
  textColor = "#fff",
  bgColor,
  onClick,
  className,
}) => {
  return (
    <button
      style={{ color: textColor, backgroundColor: bgColor }}
      className={twMerge(
        `flex items-center gap-3 border border-quaternary cursor-pointer rounded-sm px-3 py-2 2xl:py-4 transition-all duration-300 ${className}`
      )}
      onClick={onClick}
    >
      {children}
      <span className="font-semibold">{text}</span>
    </button>
  );
};

export default SideButton;
