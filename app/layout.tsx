import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "../components/layout/NavigationBar";

export const metadata: Metadata = {
  title: "NearAnime — Watch Anime Online",
  description:
    "Stream the latest anime in HD. Trending, seasonal, and classic anime all in one place.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#e8eef8] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
