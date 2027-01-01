import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/seo";

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Kidokinetiq — recuperare și prevenție",
  description: "Kinetoterapie specializată pentru copii cu afecțiuni neurologice. Hidrokinetoterapie, terapie acvatică și recuperare medicală pediatrică.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" }, // each page's own address (the home page sets its own: on Vercel this gives /index)
  // The link preview (WhatsApp, Facebook); its title and description are the page's.
  openGraph: { type: "website", locale: "ro_RO", siteName: "Kidokinetiq", images: ["/logo.png"] },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={nunito.variable}>
      <body className="min-h-screen flex flex-col bg-cream antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
