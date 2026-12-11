import { useState } from "react";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <section id="contacto" className="seccion">
      <h2>Formulario de Contacto</h2>
      <form onSubmit={manejarEnvio}>
        <label htmlFor="nombre">Nombre completo:</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={nombre}
          onChange={(e) => {
            setNombre(e.target.value);
            setEnviado(false);
          }}
          required
        />

        <label htmlFor="correo">Correo electrónico:</label>
        <input
          type="email"
          id="correo"
          name="correo"
          value={correo}
          onChange={(e) => {
            setCorreo(e.target.value);
            setEnviado(false);
          }}
          required
        />

        <label htmlFor="mensaje">Mensaje:</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows="4"
          value={mensaje}
          onChange={(e) => {
            setMensaje(e.target.value);
            setEnviado(false);
          }}
          required
        />

        <button type="submit">Enviar</button>
      </form>

      {enviado && (
        <p className="mensaje-enviado" role="status">
          Mensaje registrado en esta demostración escolar. Para cotizar
          impresiones al instante también puedes escribirnos por WhatsApp.
        </p>
      )}
    </section>
  );
}

export default Contacto;
