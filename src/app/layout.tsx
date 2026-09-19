import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Nouveau projet",
    template: "%s | Nouveau projet",
  },
  description: "Nouveau projet",
};

/** Layout racine : document HTML commun à toutes les pages. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
