import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUCIDE — Cartographie vérifiable de l’influence",
  description: "Relations documentées, preuves visibles, limites explicites.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <header className="topbar">
          <a className="brand" href="/">LUCIDE</a>
          <span className="tagline">Cartographie vérifiable de l’influence</span>
        </header>
        <main>{children}</main>
        <footer>
          <strong>LUCIDE</strong> — le moteur distingue les faits documentés, leurs limites et ce qui reste inconnu.
        </footer>
      </body>
    </html>
  );
}
