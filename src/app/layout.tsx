import type { Metadata } from "next";
import "../styles/globals.css";
import AosInit from "../components/AosInit";

export const metadata: Metadata = {
  title: "Hamid Nawaz",
  description:
    "Professional full-stack developer portfolio showcasing projects and expertise",
  metadataBase: new URL("https://hamid-nawaz.vercel.app/"),
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hamid-nawaz.vercel.app/",
    siteName: "Hamid Nawaz Portfolio",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
      </head>
      <body>
        <AosInit />
        {children}
      </body>
    </html>
  );
}
