import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Psyjacielska Dolina — hodowla psów rasowych",
  description: "Psyjacielska Dolina — profesjonalna hodowla psów rasowych. Miłość, doświadczenie i najwyższe standardy opieki. Zarejestrowana hodowla z rodowodami FCI.",
  keywords: "hodowla psów, psy rasowe, szczenięta, Golden Retriever, Labrador, hodowla zarejestrowana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
