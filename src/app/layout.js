import { Roboto } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  title: "Qualys Lucius",
  description:
    "Qualys Lucius is a vulnerability management and patch deployment platform that automates the discovery, approval, and deployment of security patches based on Qualys vulnerability reports.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} antialiased bg-primary`}>
        <Navbar />
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
