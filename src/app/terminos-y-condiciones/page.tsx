// app/terminos-y-condiciones/page.tsx
export default function TerminosYCondicionesPage() {
  return (
    <article>
      <h2>Términos y condiciones de uso</h2>
      <p>
        Estos Términos y condiciones regulan el uso de{" "}
        <strong>mediqIA</strong>, un entorno de prueba para asistentes
        virtuales, automatizaciones y flujos de mensajería integrados con
        WhatsApp Business y otros servicios relacionados.
      </p>

      <h3>1. Naturaleza del servicio</h3>
      <p>
        mediqIA no es un servicio de atención médica ni reemplaza sistemas
        clínicos oficiales, historias clínicas ni plataformas formales de
        gestión de pacientes. Se trata exclusivamente de un entorno técnico
        destinado a:
      </p>
      <ul>
        <li>Desarrollo y prueba de flujos conversacionales.</li>
        <li>Validación de integraciones con APIs externas.</li>
        <li>
          Simulación de procesos de agendamiento de turnos y atención digital.
        </li>
      </ul>

      <h3>2. Uso permitido</h3>
      <p>
        El uso de mediqIA está limitado a pruebas internas y entornos
        controlados por el equipo responsable del sistema. No está previsto para
        su uso directo por parte del público general como sistema definitivo de
        gestión de turnos o consultas médicas.
      </p>

      <h3>3. Contenido generado por el asistente</h3>
      <p>
        Las respuestas generadas por el asistente virtual, los mensajes
        automáticos y cualquier contenido generado en mediqIA tienen carácter
        orientativo o de prueba. No constituyen:
      </p>
      <ul>
        <li>Diagnóstico médico.</li>
        <li>Indicación terapéutica.</li>
        <li>Asesoramiento profesional médico, legal o de otro tipo.</li>
      </ul>

      <p>
        Ante cualquier duda de salud, siempre se debe consultar con
        profesionales habilitados y canales oficiales.
      </p>

      <h3>4. Responsabilidad</h3>
      <p>
        Los responsables de mediqIA no asumen responsabilidad por decisiones o
        acciones tomadas exclusivamente sobre la base de interacciones de prueba
        en este entorno. El uso fuera del contexto técnico previsto es
        responsabilidad de quien lo realiza.
      </p>

      <h3>5. Integraciones y servicios de terceros</h3>
      <p>
        mediqIA puede conectarse con APIs y servicios de terceros (por ejemplo,
        WhatsApp Business Cloud API, sistemas de mensajería o plataformas de
        automatización). Cada uno de estos servicios externos tiene sus propios
        términos y políticas, que deben ser revisados y aceptados
        independientemente.
      </p>

      <h3>6. Modificaciones del servicio</h3>
      <p>
        mediqIA puede ser modificado, suspendido o desactivado total o
        parcialmente en cualquier momento, sin obligación de previo aviso, en
        función de las necesidades técnicas o de negocio del proyecto.
      </p>

      <h3>7. Contacto</h3>
      <p>
        Para consultas relacionadas con estos Términos y condiciones o con el
        funcionamiento de mediqIA, se puede escribir a:
        <br />
        <strong>soporte@mediqia.test</strong>
      </p>

      <h3>8. Aceptación</h3>
      <p>
        El uso de mediqIA en el contexto de pruebas implica la aceptación de
        estos Términos y condiciones. Si no estás de acuerdo con ellos, no
        debes utilizar el sistema ni sus integraciones asociadas.
      </p>
    </article>
  );
}