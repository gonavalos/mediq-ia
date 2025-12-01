// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h2>Documentación legal de mediqIA</h2>
      <p>
        Este sitio contiene la documentación legal mínima necesaria para el uso
        de <strong>mediqIA</strong>, un entorno de pruebas para asistentes
        virtuales, automatizaciones y flujos de mensajería (incluyendo
        integraciones con WhatsApp Business).
      </p>

      <p>Puedes acceder a los documentos legales en los siguientes enlaces:</p>

      <ul>
        <li>
          <Link href="/politica-de-privacidad">
            Política de privacidad
          </Link>
        </li>
        <li>
          <Link href="/terminos-y-condiciones">
            Términos y condiciones de uso
          </Link>
        </li>
      </ul>

      <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1.5rem" }}>
        Nota: mediqIA es un entorno técnico de prueba y no reemplaza los
        sistemas oficiales de gestión de pacientes, turnos o historias clínicas
        de ninguna institución de salud.
      </p>
    </div>
  );
}