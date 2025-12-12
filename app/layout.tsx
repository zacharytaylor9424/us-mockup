import type { Metadata } from "next";
import { Catamaran, Montserrat, Fira_Code } from "next/font/google";
import "./globals.css";
import { ContactSheetProvider } from "@/components/contact-sheet-context";

const catamaran = Catamaran({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "UpdateSet - Intelligent Analytics, Finally",
  description: "Technical consulting firm partnered with ServiceNow, DocuSign, and Axonius",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${catamaran.variable} ${montserrat.variable} ${firaCode.variable} antialiased`}
      >
        <ContactSheetProvider>
          {children}
        </ContactSheetProvider>
      </body>
    </html>
  );
}
