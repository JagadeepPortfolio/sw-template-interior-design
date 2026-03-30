import { Libre_Caslon_Display, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import SmoothScroll from "@/components/SmoothScroll";

const libreCaslon = Libre_Caslon_Display({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Verso Design Studio | Interior Design in Gachibowli, Hyderabad",
  description:
    "Architecture-led interior design studio in Gachibowli, Hyderabad. 280+ projects delivered. Modular kitchens, living rooms, bedrooms, offices & commercial interiors.",
  keywords:
    "interior design Hyderabad, interior designer Gachibowli, modular kitchen Hyderabad, home interior design, office interior Hyderabad",
  openGraph: {
    title: "Verso Design Studio | Interior Design in Gachibowli, Hyderabad",
    description:
      "Architecture-led interior design studio in Gachibowli, Hyderabad. 280+ projects delivered.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${libreCaslon.variable} ${sora.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCTA />
        </SmoothScroll>
      </body>
    </html>
  );
}
