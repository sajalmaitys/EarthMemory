import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EarthMemory — Planetary Intelligence",
  description:
    "Global environmental intelligence platform tracking forest, water, urban, and flood/coastal changes over time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fcfaf7] text-[#423d38] font-sans">
        {children}
      </body>
    </html>
  );
}
