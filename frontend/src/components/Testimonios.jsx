const testimonios = [
  {
    texto:
      '"Excelente servicio, las impresiones están listas muy rápido y me ahorra tiempo en las mañanas mandando mensaje por WhatsApp."',
    autor: "- Yaneli, Estudiante",
  },
  {
    texto:
      '"Siempre encuentro todos los materiales que mis hijos necesitan para la escuela muy cerca de casa."',
    autor: "- Señora Reina, Vecina de la comunidad",
  },
];

function Testimonios() {
  return (
    <section id="testimonios" className="seccion">
      <h2>Testimonios de Clientes</h2>
      {testimonios.map((item) => (
        <div key={item.autor} className="testimonio">
          <p>{item.texto}</p>
          <small>{item.autor}</small>
        </div>
      ))}
    </section>
  );
}

export default Testimonios;
