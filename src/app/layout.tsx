import type { Metadata } from "next";
import { Inter, Orbitron, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anuj Kumar | Developer & Product Engineer",
  description: "Portfolio of Anuj Kumar - Full Stack Developer & Creative Technologist specializing in scalable backend architectures (Java, Spring Boot), AI integrations, and interactive modern frontend experiences (React, Next.js).",
  keywords: ["Anuj Kumar", "Full Stack Developer", "Backend Engineer", "Spring Boot", "React Developer", "Next.js", "Java Developer", "Software Engineer Portfolio"],
  authors: [{ name: "Anuj Kumar" }],
  creator: "Anuj Kumar",
  openGraph: {
    title: "Anuj Kumar | Developer & Product Engineer",
    description: "Building scalable digital systems and creative tech solutions. Java, Spring Boot, React, Docker & AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Kumar | Developer & Product Engineer",
    description: "Building scalable digital systems and creative tech solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-bg text-foreground">
        {children}
      </body>
    </html>
  );
}
