import type { Metadata } from "next";
import { siteOrigin } from "@/lib/metadata";
import { Chatbase } from "@/components/chat/Chatbase";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import PageTransition from "@/components/ui/PageTransition";
import { display, geist } from "@/lib/fonts";
import "./globals.css";
import "./home-motion.css";
import "./studio.css";
import "./project-previews.css";
import "./services.css";

export const metadata: Metadata = {
  title: "Zeconic Web Solutions",
  metadataBase: new URL(siteOrigin),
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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${display.variable} ${geist.variable} min-h-screen bg-background font-body text-textPrimary antialiased`}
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
