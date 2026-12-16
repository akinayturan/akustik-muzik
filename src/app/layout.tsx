import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akustik Müzik | Kendi ritmini bul",
  description: "Akustik Müzik’te piyano, gitar ve keman ile müziğe yer açın. Eğitimleri keşfedin, okulumuzla tanışın.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
