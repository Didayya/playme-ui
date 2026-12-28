import type { Metadata } from "next";

import "../styles/global.css";

export const metadata: Metadata = {
  title: "Your favourite quiz and trivia tournament.",
  description: "Family-friendly live quiz tournaments.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
