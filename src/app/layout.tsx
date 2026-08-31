import type { Metadata } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "VION Events — Premium Event Management in Ethiopia",
  description:
    "VION Events plans and produces corporate programs, graduations, and social celebrations in Addis Ababa and Hawassa, Ethiopia — with creativity and precision.",
  keywords: [
    "event management Ethiopia",
    "event organizer Addis Ababa",
    "corporate event planner Ethiopia",
    "event production company Ethiopia",
    "Hawassa event planner",
  ],
  openGraph: {
    title: "VION Events — Premium Event Management in Ethiopia",
    description:
      "Creative event management across Addis Ababa and Hawassa — corporate programs, graduations, and curated social events.",
    url: "https://vionevents.com",
    siteName: "VION Events",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
