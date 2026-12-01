import { Lexend } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nischay.is-a-fullstack.dev"),
  title: "Nischay Dilhor | Full-Stack Developer",
  description: "Portfolio of Nischay Dilhor, a full-stack developer building with React, Next.js and the MERN stack.",
  authors: [{ name: "Nischay Dilhor" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nischay Dilhor | Full-Stack Developer",
    url: "https://nischay.is-a-fullstack.dev",
    siteName: "Nischay Dilhor",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lexend.variable}>
      <body className="font-sans antialiased">
       <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}