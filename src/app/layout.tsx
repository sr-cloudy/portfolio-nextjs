import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Patil | Associate Web Developer Portfolio",
  description: "Professional portfolio of Krishna Patil, a 2023 Computer Engineering Graduate and active Associate Web Developer. Discover full-stack projects, core technical skills, and connect directly.",
  keywords: ["Krishna Patil", "Web Developer Portfolio", "Associate Web Developer", "Computer Engineer", "Next.js Portfolio", "React Developer Portfolio", "India Web Developer"],
  authors: [{ name: "Krishna Patil" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
