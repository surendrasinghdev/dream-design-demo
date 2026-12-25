import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: "Countertops, cabinets and remodeling in Knoxville | Dream Design", template: "%s | Dream Design, Knoxville" },
  description: "Design concept. Countertops, custom cabinets, bathrooms and decks in Knoxville, TN.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="pb-19 lg:pb-0">
        <p className="bg-forest-deep px-4 py-1.5 text-center text-sm text-sage">
          Design concept<span className="max-sm:hidden"> for Dream Design Tops and Customs</span>. Not the live website.
        </p>
        <Header />
        <main>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
