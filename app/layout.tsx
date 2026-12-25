import type { Metadata } from "next";
import { Besley, Public_Sans } from "next/font/google";
import "./globals.css";

const besley = Besley({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-besley" });
const publicSans = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-public-sans" });

export const metadata: Metadata = {
  title: "Countertops and cabinets in Knoxville | Dream Design Tops and Customs",
  description: "Design concept. Granite, quartz and marble countertops, custom cabinets and refacing in Knoxville, TN.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${besley.variable} ${publicSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
