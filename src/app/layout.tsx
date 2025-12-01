// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mediq IA - Legal",
  description:
    "Política de privacidad y términos de servicio para el entorno de pruebas Romagosa AI Sandbox."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          backgroundColor: "#f5f5f5",
          color: "#111"
        }}
      >
        <header
          style={{
            padding: "1rem 1.5rem",
            backgroundColor: "#0E3A5D",
            color: "#fff"
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.2rem" }}>Mediq AI </h1>
          <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9 }}>
            Entorno de pruebas para asistente de mensajería
          </p>
        </header>
        <main
          style={{
            maxWidth: "900px",
            margin: "2rem auto",
            padding: "1.5rem",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.04)"
          }}
        >
          {children}
        </main>
        <footer
          style={{
            textAlign: "center",
            fontSize: "0.8rem",
            padding: "1.5rem 0",
            color: "#666"
          }}
        >
          © {new Date().getFullYear()} Mediq IA
        </footer>
      </body>
    </html>
  );
}