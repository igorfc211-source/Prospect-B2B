import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultor B2B com IA",
  description: "Consultor de vendas B2B inteligente com análises precisas e geração de copy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
