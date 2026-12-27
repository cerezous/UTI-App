import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "UTI App",
    template: "%s · UTI App",
  },
  description: "Gestión hospitalaria y ficha clínica.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} light h-full antialiased`} data-theme="light">
      <body className="min-h-full bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
