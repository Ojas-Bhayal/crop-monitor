import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "CropSense AI — Crop Monitoring & Irrigation Advisory",
  description:
    "AI-Driven Automated Crop Type, Moisture Stress Detection and Irrigation Advisory using Optical & Microwave Satellite Data — BAH 2026 Hackathon by Astrophiles",
  keywords: [
    "crop monitoring",
    "irrigation advisory",
    "NDVI",
    "moisture stress",
    "satellite imagery",
    "precision agriculture",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
