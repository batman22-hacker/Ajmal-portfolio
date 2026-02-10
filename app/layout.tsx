import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammed Ajmal Khan | Portfolio",
  description:
    "Portfolio of Mohammed Ajmal Khan - Full Stack Developer & Cybersecurity Learner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased scroll-smooth">
        {children}
      </body>
    </html>
  );
}
