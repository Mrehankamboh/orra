import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-text">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
