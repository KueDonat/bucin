import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Birthday, Chele ✨ | BlueWish Celebration",
  description: "Sebuah ucapan hangat dan doa terbaik untuk hari istimewa Chele dengan desain glassmorphic yang elegan.",
  keywords: ["birthday", "chele", "celebration", "bluewish", "surprise", "nextjs"],
  authors: [{ name: "BlueWish Studio" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-[#f9f9fb] text-[#1a1c1d] font-sans relative min-h-screen overflow-x-hidden selection:bg-[#bfe9ff] selection:text-[#416a7d]">
        {/* Background Mesh Gradient Shader */}
        <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/60 via-slate-50 to-blue-50/40" />
        
        {/* Ambient Light Orbs */}
        <div className="fixed top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse" />
        <div className="fixed bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-amber-100/30 rounded-full blur-[140px] -z-10 pointer-events-none" />

        {children}
      </body>
    </html>
  );
}
