import type { Metadata } from "next";
import { Geist, Geist_Mono,Inter} from "next/font/google";
import "./globals.css";

const Interfont = Inter({
  variable : "--Text-Inter",
  subsets :["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paras Khandelwal | Trainee Engineer at omniXM",
  description:
    "Portfolio of Paras Khandelwal — Trainee Engineer at omniXM in Pune. Full-stack, OLAP, agentic AI, Runforge, and NexusIDE.",
  icons: {
    icon: '/online-resume.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${Interfont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
