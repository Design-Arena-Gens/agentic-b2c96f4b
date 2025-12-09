import "./globals.css";
import { Poppins, Inter } from "next/font/google";

const heading = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading"
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

export const metadata = {
  title: "Adcraze | Performance-Driven Advertising for Relentless Revenue Growth",
  description:
    "Adcraze is the performance advertising partner for growth-focused brands. We build ROI-positive campaigns that scale your revenue without scaling wasted spend."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-white text-slate-900">{children}</body>
    </html>
  );
}
