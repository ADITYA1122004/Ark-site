import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARK Technologies | Powering What's Next !",
  description: "Celestial Architecture for the Modern Enterprise. Elevate your digital infrastructure with ARK's ethereal computing model. Seamless, secure, and infinitely scalable.",
  keywords: ["ARK Technologies", "cloud computing", "AI", "enterprise", "security", "analytics"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark overscroll-none bg-[#0a0118]">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#0a0118] text-foreground overflow-x-hidden overscroll-none">
        {children}
      </body>
    </html>
  );
}
