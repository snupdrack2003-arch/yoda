import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YODA - Generador de Documentos",
  description: "Yoda Generador de Documentos - Sistema de Administracion",
  authors: [{ name: "Deckso Gamez" }],
  metadataBase: new URL("https://daxserdig.site"),
  openGraph: {
    title: "YODA - Generador de Documentos",
    description: "Yoda Generador de Documentos - Sistema de Administracion",
    url: "https://daxserdig.site",
    siteName: "YODA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
