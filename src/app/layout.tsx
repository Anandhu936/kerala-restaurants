import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tharavadu Heritage | Authentic Kerala Restaurant",
  description: "Experience the rich culinary heritage of Kerala at Tharavadu Heritage. Serving authentic traditional delicacies like Sadya, Appam, Malabar Beef Fry, Thalassery Biryani, and fresh seafood.",
  keywords: ["Kerala restaurant", "Tharavadu Kochi", "Kochi restaurant", "Authentic Kerala food", "Sadya Kochi", "Malabar Biryani", "Kerala meals"],
  authors: [{ name: "Tharavadu Culinary Team" }],
  openGraph: {
    title: "Tharavadu Heritage | Authentic Kerala Restaurant",
    description: "Experience the rich culinary heritage of Kerala. Serving traditional delicacies like Sadya, Appam, Malabar Beef Fry, and Thalassery Biryani.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-coconut-cream text-bronze-wood font-sans">
        {children}
      </body>
    </html>
  );
}
