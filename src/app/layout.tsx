import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://www.rawwat.com";
const SITE_TITLE = "Vishwajeet Rawat — Personal Developer Portfolio";
const SITE_DESCRIPTION =
  "Personal developer portfolio of Vishwajeet Rawat — Full Stack & Backend Software Engineer (SWE Intern at DDPI Groups Jul–Nov 2026 and Ambiguity Labs), building CarePulse HIMS, transactional PostgreSQL/Prisma backends, multi-model AI pipelines, and production AWS/Vercel systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Vishwajeet Rawat",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Vishwajeet Rawat Portfolio",
  authors: [{ name: "Vishwajeet Rawat", url: SITE_URL }],
  creator: "Vishwajeet Rawat",
  publisher: "Vishwajeet Rawat",
  keywords: [
    "Vishwajeet Rawat",
    "Personal Developer Portfolio",
    "Software Developer Portfolio",
    "Full Stack Developer",
    "Software Engineer",
    "DDPI Groups",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "AWS",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Vishwajeet",
    lastName: "Rawat",
    username: "vishurawat1",
    url: SITE_URL,
    siteName: "Vishwajeet Rawat — Personal Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/vr-logo-white-transparent.png",
        width: 512,
        height: 512,
        alt: "Vishwajeet Rawat — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/vr-logo-white-transparent.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/vr-logo-white-transparent.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/vr-logo-white-transparent.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full m-0 p-0 bg-[#05070a] text-[#dfe7e0] overflow-hidden">
        {children}
      </body>
    </html>
  );
}
