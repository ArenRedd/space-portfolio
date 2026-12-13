import type { Metadata } from "next";
import Script from "next/script";

import "@/styles/style.css";
import "@/styles/common/no-cursor.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "material-symbols/rounded.css";

import Cursor from "@/components/Cursor";
import StickyLoveTab from "@/components/StickyLoveTab";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  title: "Anandram Mohan",
  description:
    "Cybersecurity student and cloud engineer from India specializing in secure cloud platforms. Currently building AI Threat Detection, SOC Lab, K3s AI Agent, and open-source security projects.",
  metadataBase: new URL("https://space.anandram.me/"),
  keywords:
    "Anandram Mohan, ArenRedd, Cybersecurity, Cloud Security, AWS, Cloud Engineer, DevSecOps, Portfolio, Arifa Tech",
  openGraph: {
    type: "article",
    title: "Anandram Mohan - Cybersecurity & Cloud Engineer Space.",
    description:
      "Cybersecurity student and cloud engineer from India specializing in secure cloud platforms. Currently building AI Threat Detection, SOC Lab, K3s AI Agent, and open-source security projects.",
    url: "https://space.anandram.me/",
    images: [
      {
        url: "/assets/img/web-preview.jpg",
        width: 1920,
        height: 945,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anandram Mohan",
    description:
      "Cybersecurity student and cloud engineer from India specializing in secure cloud platforms. Currently building AI Threat Detection, SOC Lab, K3s AI Agent, and open-source security projects.",
    images: ["/assets/img/web-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght,wdth,ROND@6..144,1..1000,100..150,0..100&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Cursor />
        <StickyLoveTab />
        {children}
      </body>
    </html>
  );
}
