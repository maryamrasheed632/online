import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ReadVerse — Online Library",
  description: "Attractive online library built with Next.js 15 + TypeScript + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
