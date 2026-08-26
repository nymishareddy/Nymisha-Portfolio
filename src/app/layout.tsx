import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "C. Nymisha Reddy | Software Engineer & Full Stack Developer",
  description: "Computer Science Engineer | Full Stack Developer | AI & Cloud Enthusiast. View my featured full-stack projects, AI mental health platform, and cloud certifications.",
  keywords: [
    "C. Nymisha Reddy",
    "Nymisha Reddy",
    "Software Engineer Portfolio",
    "Full Stack Developer Hyderabad",
    "Computer Science Engineer KMIT",
    "React Node.js Developer",
    "AI Cloud Enthusiast"
  ],
  authors: [{ name: "C. Nymisha Reddy", url: "mailto:nymishareddyc@gmail.com" }],
  creator: "C. Nymisha Reddy",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nymishareddy.dev",
    title: "C. Nymisha Reddy | Software Engineer & Full Stack Developer",
    description: "Computer Science Engineer | Full Stack Developer | AI & Cloud Enthusiast. View my featured full-stack projects, AI mental health platform, and cloud certifications.",
    siteName: "Nymisha Reddy Portfolio",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} dark antialiased scroll-smooth`}>
      <body className="font-sans bg-[#09090B] text-zinc-100 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
