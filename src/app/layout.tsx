import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar, Footer, ScrollProgress } from "@/components/layout";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vijayseethala.vercel.app"),
  title: {
    default: "Vijay Kumar Seethala | Software Engineer",
    template: "%s | Vijay Kumar Seethala",
  },
  description:
    "Software Engineer at Siemens with 5+ years of experience in AI/C++ development, PCS 7 domain testing, and industrial automation. ISTQB Certified AI Tester.",
  keywords: [
    "Vijay Kumar Seethala",
    "Software Engineer",
    "Siemens",
    "C++",
    "AI Developer",
    "PCS 7",
    "Industrial Automation",
    "ISTQB",
    "Portfolio",
  ],
  authors: [{ name: "Vijay Kumar Seethala" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vijay Kumar Seethala | Software Engineer",
    description:
      "Software Engineer at Siemens — AI, C++, Industrial Automation",
    siteName: "Vijay Kumar Seethala Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vijay Kumar Seethala | Software Engineer",
    description:
      "Software Engineer at Siemens — AI, C++, Industrial Automation",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
