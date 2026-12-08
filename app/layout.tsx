import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import SaveProvider from "@/components/SaveProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoidTracker",
  description: "Track quests and collectibles. Progress is saved in your browser, no login needed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100 font-sans">
        <SaveProvider>
          <NavBar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        </SaveProvider>
      </body>
    </html>
  );
}
