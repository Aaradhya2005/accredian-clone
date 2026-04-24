import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Accredian Enterprise",
  description: "B2B SaaS corporate landing page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col pt-16">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ContactModal />
      </body>
    </html>
  );
}
