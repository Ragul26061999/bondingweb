import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bonding Web | We Build Software That Connects",
  description: "Bonding Web transforms complex challenges into seamless digital experiences. Your partner in scalable web, mobile, and cloud solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${openSans.variable} antialiased bg-white text-gray-900`}
      >
        <NavigationBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
