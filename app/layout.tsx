import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";

const customFont = Cinzel({ subsets: ["latin"], variable: "--font-theme", weight: ["400", "700"] });

export const metadata: Metadata = { title: "GlyphMind | Arcane Coordinate Divination", description: "Arcane Coordinate Divination" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${customFont.variable} font-sans antialiased min-h-screen flex flex-col`} style={{ backgroundColor: '#100014' }}>
        {children}
      </body>
    </html>
  );
}