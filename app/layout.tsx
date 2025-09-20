import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "EStore - Your One-Stop Shop for Everything!",
  description: "Welcome to EStore, your one-stop shop for everything you need. Discover a wide range of products at unbeatable prices. Shop now and experience the best in online shopping!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
