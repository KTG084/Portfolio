import type { Metadata, Viewport } from "next";
import { Georama, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Dock from "@/components/Dock";
import Navbar from "@/components/Navbar";
import Spotlight from "@/components/Spotlight";
import Wallpaper from "@/components/Wallpaper";
import { profile } from "@/data/portfolio";

const georama = Georama({ subsets: ["latin"], variable: "--font-georama" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto" });

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  openGraph: { title, description: profile.description, url: "/", type: "website", images: ["/images/og.jpg"] },
  twitter: { card: "summary_large_image", title, description: profile.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0b0d10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${georama.variable} ${robotoMono.variable} antialiased`}>
        <Wallpaper />
        <Navbar />
        {children}
        <Dock />
        <Spotlight />
      </body>
    </html>
  );
}
