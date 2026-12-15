import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlowAffiliator Studio — AI Video Affiliate & Google Flow Prompt Engine",
  description:
    "Rancang konsep video affiliate TikTok/Shopee, hook viral, indikator nuansa, tema editing, dan prompt siap paste ke Google Flow untuk produksi konten brutal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full bg-[#09090b] text-zinc-100 font-sans selection:bg-amber-400/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
