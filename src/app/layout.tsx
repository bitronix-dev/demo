import type { Metadata } from "next";
import { LangProvider } from "@/contexts/LangContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "BITRONIX · Digital Asset Trading",
  description: "KYC-verified digital asset trading platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <LangProvider initial="th">{children}</LangProvider>
      </body>
    </html>
  );
}
