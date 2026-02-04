import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Francis Albert Mercado | Elite IT Recruitment Specialist",
  description: "Senior IT & Technical Recruitment Specialist with 20+ years of BPO and RPO experience. Expert in Executive Search and Global Talent Acquisition.",
  keywords: ["IT Recruitment", "Technical Recruiter", "Executive Search", "Global Sourcing", "Francis Albert Mercado"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased selection:bg-primary/30 selection:text-white`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
