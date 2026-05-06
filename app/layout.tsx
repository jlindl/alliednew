import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://allied.example.com"),
  title: {
    default: "Allied Insurance — Commercial Insurance Specialists",
    template: "%s · Allied Insurance",
  },
  description:
    "Specialist commercial insurance and risk solutions by Allied Insurance Services Ltd. Tailored coverage, fast claims, expert support.",
  openGraph: {
    title: "Allied Insurance — Commercial Insurance Specialists",
    description:
      "Tailored coverage, fast claims, and expert support for businesses across ten core industries.",
    type: "website",
    siteName: "Allied Insurance",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "Allied Insurance Services Ltd",
  url: "https://allied.example.com",
  telephone: "+44 1942 403370",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wigan",
    addressCountry: "GB",
  },
  identifier: "FCA 309497",
  areaServed: "GB",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="bg-paper text-ink min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-full"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
