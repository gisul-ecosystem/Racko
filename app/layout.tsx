import type { Metadata } from "next";

import BookDemoModal from "@/components/ui/BookDemoModal";
import { DemoModalProvider } from "@/components/ui/DemoModalContext";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { GeistMono, GeistSans, fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Racko",
  description: "Racko builds dark enterprise infrastructure experiences for modern teams.",
  icons: {
    icon: "/images/faviconRacko.png",
    shortcut: "/images/faviconRacko.png",
    apple: "/images/faviconRacko.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontVariables} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-bg-900 text-text-body font-sans antialiased">
        <DemoModalProvider>
          <Navbar />
          {children}
          <Footer />
          <BookDemoModal />
        </DemoModalProvider>
      </body>
    </html>
  );
}
