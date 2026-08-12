import { Space_Grotesk, Inter } from "next/font/google";
import "./index.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-secondary",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "AI FOR STUDENTS | Study Smarter",
  description: "Master AI Before AI Masters Your Study Routine. The ultimate AI study blueprint for 2026.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
