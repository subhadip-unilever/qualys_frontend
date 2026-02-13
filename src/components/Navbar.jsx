"use client";
import Image from "next/image";
import React, { use } from "react";
import logo from "../assets/qualys_logo.svg";
import User from "./User";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();

  return (
    <nav className="sm:px-8 py-4 flex justify-between items-center fixed top-0 w-screen bg-primary z-10">
      <Image
        src={logo}
        alt="Qualys"
        onClick={() => router.push("/")}
        className="cursor-pointer"
      />
      <User />
    </nav>
  );
};

export default Navbar;
