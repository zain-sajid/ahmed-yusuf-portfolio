import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

const description =
  "Ahmed Yusuf's portfolio: AI evaluation, statistical modeling, and economics research.";

export const metadata: Metadata = {
  title: "Ahmed Yusuf | AI Evaluation, Finance & Economics Research",
  description,
  openGraph: { title: "Ahmed Yusuf", description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#101014" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
