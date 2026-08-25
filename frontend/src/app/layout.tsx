import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bengaluru Resilience AI",
  description: "Real-Time Extreme Weather Intelligence",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col font-sans text-slate-300 bg-[#0a0f1a] selection:bg-cyan-500/30">
        {children}
      </body>
    </html>
  );
}
