import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arthur Shahinyan — UX Designer & Technical Expert",
  description:
    "UX Designer and Technical Expert at Apple. Informatics @ UC Irvine, Class of 2026. Designing experiences that enrich lives.",
  keywords: ["UX Designer", "Apple", "UC Irvine", "Informatics", "HCI", "Product Design"],
  authors: [{ name: "Arthur Shahinyan" }],
  openGraph: {
    title: "Arthur Shahinyan — UX Designer & Technical Expert",
    description: "Designing experiences that enrich lives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="preload"
          href="/fonts/sf-pro-display/sf-pro-display-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#f5f5f7" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var s=localStorage.getItem("theme");if(s==="light"){d.classList.remove("dark")}else{d.classList.add("dark")}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
