import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import Navbar from "@/component/Layout/Navbar/Navbar";
import Footer from "@/component/Layout/Footer/Footer";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Moon Star Luxury Stay",
  description: "Experience timeless luxury at Moon Star – a sanctuary of comfort and elegance in Kathmandu, Nepal.",
  keywords: "Moon Star Hotel, luxury hotel Kathmandu, Nepal hotel, hotel booking, luxury stay Nepal",
  openGraph: {
    title: "Moon Star Luxury Stay",
    description: "Experience timeless luxury at Moon Star – a sanctuary of comfort and elegance in Kathmandu, Nepal.",
    url: "https://moonstarhotel.com",
    siteName: "Moon Star Luxury Stay",
    images: [{ url: "/images/logo/logo.png", width: 800, height: 600 }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><OrderProvider><Navbar />{children}<Footer /></OrderProvider></body>
    </html>
  );
}
