import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORRA — Spatial studio",
  description:
    "ORRA creates bold digital experiences. A spatial studio for creative direction, websites, motion, and 3D.",
};

export const viewport: Viewport = {
  themeColor: "#020504",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-text">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
