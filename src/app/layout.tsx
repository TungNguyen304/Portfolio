import type { Metadata } from "next";
import "./globals.css";
import RealisticSpace from "@/components/RealisticSpace";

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
      <body className="antialiased text-white relative">
        <RealisticSpace />
        <div className="content-wrapper relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
