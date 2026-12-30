import type { Metadata } from "next";
import { Chatbase } from "@/components/chat/Chatbase";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import PageTransition from "@/components/ui/PageTransition";
import { geist, geistMono } from "@/lib/fonts";
import "./globals.css";
import "./home-motion.css";

export const metadata: Metadata = {
  title: {
    default: "Zeconic Web Solutions",
    template: "%s | Zeconic Web Solutions",
  },
  description:
    "Custom websites and AI chatbots for small businesses across the US. Built with React and Next.js.",
  metadataBase: new URL("https://websolutions.zeconic.com"),
  openGraph: {
    title: "Zeconic Web Solutions",
    description:
      "Custom websites and AI chatbots for small businesses across the US.",
    url: "https://websolutions.zeconic.com",
    siteName: "Zeconic Web Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeconic Web Solutions",
    description:
      "Custom websites and AI chatbots for small businesses across the US.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} min-h-screen bg-background font-body text-textPrimary antialiased`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Chatbase />
      </body>
    </html>
  );
}
