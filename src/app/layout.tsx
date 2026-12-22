import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Storefront } from "@/components/Storefront";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navbar/Navbar";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: "variable",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Faza Tools | Pro Tool Sales, Repair, Calibration & Rentals",
  description:
    "Faza Tools — Authorized power tool sales, certified repair & calibration workshop, blade sharpening, annual maintenance (AMC), and equipment rentals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f7f7f7] font-sans text-[#171717]">
        <Storefront>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Storefront>
      </body>
    </html>
  );
}
