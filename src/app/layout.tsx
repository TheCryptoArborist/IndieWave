import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IndieWave Technologies | VibeLink",
  description: "The digital currency and promotion network for independent music."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
