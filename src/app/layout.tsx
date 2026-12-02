
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/CustomCursor";
import ThreeHero from "@/components/ThreeHero";
import SoundHover from "@/components/SoundHover";
import SocialSidebar from "@/components/layout/SocialSidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://sonupaswan.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Sonu Paswan | Full Stack Developer",
    template: "%s | Sonu Paswan",
  },

  description:
    "Sonu Paswan is a Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js, TypeScript, MongoDB, and modern web technologies. Explore projects, skills, and professional experience.",

  applicationName: "Sonu Paswan Portfolio",

  keywords: [
    "Sonu Paswan",
    "Sonu Kumar Paswan",
    "Sonu Paswan Portfolio",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Backend Developer",
    "Frontend Developer",
    "Docker",
    "DevOps",
    "Web Developer Portfolio",
  ],

  authors: [
    {
      name: "Sonu Paswan",
      url: siteUrl,
    },
  ],

  creator: "Sonu Paswan",
  publisher: "Sonu Paswan",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sonu Paswan Portfolio",
    title: "Sonu Paswan | Full Stack Developer",
    description:
      "Explore the portfolio of Sonu Paswan, a Full Stack Developer building modern, scalable, and high-performance web applications.",
    images: [
      {
        url: "/logo.png",
        alt: "Sonu Paswan - Full Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sonu Paswan | Full Stack Developer",
    description:
      "Full Stack Developer specializing in MERN Stack, Next.js, TypeScript, and modern web technologies.",
    images: ["/logo.png"],
    creator: "@SonuPaswan",
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sonu Paswan",
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    jobTitle: "Full Stack Developer",
    knowsAbout: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "JavaScript",
      "Docker",
      "DevOps",
    ],
    sameAs: [
      "https://github.com/SonuKumarPaswan",
      "https://www.linkedin.com/in/sonukumarpaswan/",
      "https://leetcode.com/u/zsonukumar0578/",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
       
      </head>

      <body >
        <Navbar />
          {/* <CustomCursor /> */}
          <SocialSidebar />
        <main>
          <ThreeHero />
          <SoundHover />
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
