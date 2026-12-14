import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { personJsonLd } from "@/lib/site";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const description =
  "Portfolio of Ashwini Raut, a Software Developer focused on responsive web applications with React.js, Next.js, TypeScript, and Tailwind CSS.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ashwini Raut | Software Developer",
    template: "%s | Ashwini Raut",
  },
  description,
  applicationName: "Ashwini Raut",
  authors: [{ name: "Ashwini Raut" }],
  creator: "Ashwini Raut",
  keywords: [
    "Ashwini Raut",
    "Software Developer",
    "Frontend Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Navi Mumbai",
  ],
  openGraph: {
    title: "Ashwini Raut | Software Developer",
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Ashwini Raut",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashwini Raut | Software Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F2EA",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-sans text-ink">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
