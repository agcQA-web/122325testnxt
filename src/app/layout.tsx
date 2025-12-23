import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const manrope = Manrope({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope"
});

const fraunces = Fraunces({ 
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-fraunces"
});

export const metadata: Metadata = {
  title: "Airbnb - Vacation Rentals, Cabins, Beach Houses & More",
  description: "Find vacation rentals, cabins, beach houses, unique homes and experiences around the world - all made possible by Hosts on Airbnb.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${fraunces.variable} font-manrope antialiased`}>
        {children}
      </body>
    </html>
  );
}
