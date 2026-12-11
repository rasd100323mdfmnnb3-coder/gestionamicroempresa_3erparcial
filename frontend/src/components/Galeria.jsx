const articulosGaleria = [
  {
    src: "/assets/fotos/marcadores.jpeg",
    alt: "Marcadores doble punta",
    titulo: "Marcadores Doble Punta",
  },
  {
    src: "/assets/fotos/corrector.jpeg",
    alt: "Corrector",
    titulo: "Correctores",
  },
  {
    src: "/assets/fotos/calculadora.jpeg",
    alt: "Calculadora científica",
    titulo: "Calculadora Científica",
  },
  {
    src: "/assets/fotos/tijeras.jpeg",
    alt: "Tijeras",
    titulo: "Tijeras",
  },
  {
    src: "/assets/fotos/sacapuntas.jpeg",
    alt: "Sacapuntas de colores",
    titulo: "Sacapuntas",
  },
];

function Galeria() {
  return (
    <section id="galeria" className="seccion">
      <h2>Galería de Productos</h2>
      <p>
        Conoce algunos de los artículos disponibles para tus trabajos escolares y
        de oficina:
      </p>
      <div className="rejilla-galeria">
        {articulosGaleria.map((articulo) => (
          <div key={articulo.titulo} className="tarjeta-galeria">
            <img src={articulo.src} alt={articulo.alt} />
            <p>{articulo.titulo}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Galeria;
