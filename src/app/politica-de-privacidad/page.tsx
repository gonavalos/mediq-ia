// app/politica-de-privacidad/page.tsx
export default function PoliticaDePrivacidadPage() {
  return (
    <article>
      <h2>Política de privacidad</h2>
      <p>
        La presente Política de privacidad describe cómo{" "}
        <strong>mediqIA</strong> trata los datos personales que se procesan en
        el contexto de pruebas técnicas de asistentes virtuales, flujos de
        mensajería y automatizaciones conectadas a canales como WhatsApp
        Business.
      </p>

      <h3>1. Finalidad del tratamiento</h3>
      <p>
        mediqIA es un entorno de desarrollo y prueba. Los datos que puedan ser
        tratados a través de este sistema tienen como únicas finalidades:
      </p>
      <ul>
        <li>Probar flujos de conversación y de agendamiento de turnos.</li>
        <li>Evaluar la calidad de las respuestas del asistente virtual.</li>
        <li>
          Validar integraciones técnicas con APIs de terceros y sistemas de
          gestión.
        </li>
      </ul>
      <p>
        Los datos no se utilizan con fines comerciales ajenos a estas pruebas ni
        se venden a terceros.
      </p>

      <h3>2. Tipos de datos tratados</h3>
      <p>
        Durante las pruebas, el sistema puede recibir, según el flujo
        configurado:
      </p>
      <ul>
        <li>Nombre y apellido.</li>
        <li>Número de documento o identificador similar.</li>
        <li>Número de teléfono y datos de contacto.</li>
        <li>
          Mensajes de texto y, eventualmente, audios u otros contenidos
          enviados por la persona usuaria.
        </li>
        <li>
          Datos simulados o reales relativos a turnos, horarios y preferencias
          de atención.
        </li>
      </ul>

      <h3>3. Base legal</h3>
      <p>
        El tratamiento se realiza sobre la base del interés legítimo de probar,
        validar y mejorar soluciones de mensajería y automatización, siguiendo
        buenas prácticas de protección de datos personales y los principios de
        la Ley 25.326 de Protección de Datos Personales (Argentina) y normas
        análogas que resulten aplicables.
      </p>

      <h3>4. Conservación de los datos</h3>
      <p>
        Los datos tratados en este entorno se conservan únicamente durante el
        tiempo necesario para realizar las pruebas técnicas, la depuración y el
        análisis de mejoras. Luego pueden ser anonimizados o eliminados de los
        sistemas utilizados para dichas pruebas.
      </p>

      <h3>5. Destinatarios de los datos</h3>
      <p>
        El acceso a los datos se limita al equipo técnico y de negocio encargado
        del diseño, desarrollo y mantenimiento de mediqIA y de sus integraciones
        asociadas. Los datos no se comparten con terceros ajenos, salvo
        obligación legal o requerimiento de autoridades competentes.
      </p>

      <h3>6. Derechos de las personas usuarias</h3>
      <p>
        Las personas cuyos datos puedan ser tratados en el contexto de mediqIA
        pueden solicitar:
      </p>
      <ul>
        <li>Acceso a la información que les concierne.</li>
        <li>Rectificación o actualización de datos inexactos.</li>
        <li>Supresión de datos cuando corresponda.</li>
      </ul>
      <p>
        Para ejercer estos derechos pueden contactar a:
        <br />
        <strong>soporte@mediqia.test</strong>
      </p>

      <h3>7. Medidas de seguridad</h3>
      <p>
        Se aplican medidas razonables de seguridad técnica y organizativa
        orientadas a proteger los datos frente a accesos no autorizados,
        pérdida, alteración o divulgación indebida, teniendo en cuenta la
        naturaleza de un entorno de pruebas técnicas.
      </p>

      <h3>8. Actualizaciones de esta política</h3>
      <p>
        Esta Política de privacidad puede ser actualizada para reflejar cambios
        en los procesos de prueba, en las integraciones técnicas o en la
        normativa aplicable. La versión vigente estará siempre disponible en
        este mismo enlace.
      </p>
    </article>
  );
}