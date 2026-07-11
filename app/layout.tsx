import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("https://lomaobjects.local"),
  title: {
    default: "LOMA Objects",
    template: "%s / LOMA Objects"
  },
  description:
    "Objetos funcionales de diseño para casa inspirados en la silueta y los gestos del podenco.",
  openGraph: {
    title: "LOMA Objects",
    description:
      "Objetos con instinto doméstico: materia, función y durabilidad para el hogar mediterráneo.",
    images: ["/productos/Vaciabolsillos/ChatGPT Image 8 jul 2026, 12_25_20 (1).png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="w-full max-w-full overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
