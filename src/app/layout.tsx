import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "College Way | Expanding Access to Education for All",
  description:
    "College Way is a program at LaGuardia Community College (CUNY) that opens pathways to higher education for incarcerated individuals through a three-credit criminal justice course at Rikers Island.",
  keywords: [
    "College Way",
    "higher education",
    "incarcerated individuals",
    "LaGuardia Community College",
    "CUNY",
    "criminal justice",
    "Rikers Island",
    "Justice Fellows",
  ],
  openGraph: {
    title: "College Way | Expanding Access to Education for All",
    description:
      "Opening pathways to higher education for incarcerated individuals through LaGuardia Community College (CUNY).",
    url: "https://college-way.org",
    siteName: "College Way",
    type: "website",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-purple focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
