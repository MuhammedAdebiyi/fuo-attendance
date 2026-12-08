import { Rubik, Geist_Mono, Anton } from "next/font/google";
import "./globals.css";

const rubikSans = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const antonDisplay = Anton({
  variable: "--font-anton-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "FUO Attendance — Lecture attendance for Fountain University",
  description:
    "A QR check-in system for Fountain University lectures. Lecturers open a session, students scan once, and the register is signed, timed and exportable.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${rubikSans.variable} ${geistMono.variable} ${antonDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
