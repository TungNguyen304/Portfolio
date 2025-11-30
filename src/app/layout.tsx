import type { Metadata } from "next";
import "./globals.css";
import AnimatedSpace from "@/components/AnimatedSpace";

export const metadata: Metadata = {
  title: "Nguyen Van Tung | FullStack Developer",
  description: "Professional portfolio of Nguyen Van Tung - FullStack Developer specializing in React, Vue, Angular, Node.js, and more.",
  keywords: ["FullStack Developer", "React", "Vue", "Angular", "Node.js", "Next.js", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-dark-950 text-white">
        <AnimatedSpace />
        <div className="content-wrapper">
          {children}
        </div>
      </body>
    </html>
  );
}
