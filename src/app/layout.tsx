import type { Metadata } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import Footer from "@/components/Footer";

const heading = Bodoni_Moda({
  variable: "--font-heading",
  subsets: ["latin"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DZANE | Stitching Studio",
  description:
    "Nighties, Loungewear, Churidar Fabrics, Dresses & Sarees — beautifully stitched with care. Custom fits, personal touches, made for you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
