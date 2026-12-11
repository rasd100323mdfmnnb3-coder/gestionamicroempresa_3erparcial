function Inicio() {
  const urlWhatsapp =
    "https://wa.me/525524222822?text=Hola,%20quisiera%20información%20o%20cotizar%20una%20impresión";

  return (
    <section className="portada" id="portada">
      <div className="portada-contenido">
        <h2>¡Todo para tus ideas está en Crayoli!</h2>
        <p>
          Venta de artículos de papelería, copias e impresiones. Envía tus
          archivos y pasa a recogerlos sin hacer fila.
        </p>
        <div className="botones-portada">
          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noreferrer"
            className="boton-whatsapp"
          >
            Contactar por WhatsApp
          </a>
          <a href="#productos" className="boton-catalogo">
            Ver Productos
          </a>
        </div>
      </div>
      <div className="portada-imagen">
        <img
          src="/assets/fotos/crayoli.png"
          alt="Logo de Papelería Crayoli con los capibaras"
        />
      </div>
    </section>
  );
}

export default Inicio;
