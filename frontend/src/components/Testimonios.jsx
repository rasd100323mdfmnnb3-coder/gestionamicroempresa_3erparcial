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
    <section id="testimonios" class="seccion">
      <h2>Testimonios de Clientes</h2>
      <div class="testimonio">
        <p>"Excelente servicio, las impresiones están listas muy rápido y me ahorra tiempo en las mañanas mandando mensaje por WhatsApp."</p>
        <small>- Yaneli, Estudiante</small>
      </div>
      <div class="testimonio">
        <p>"Siempre encuentro todos los materiales que mis hijos necesitan para la escuela muy cerca de casa."</p>
        <small>- Señora Reina, Vecina de la comunidad</small>
      </div>
    </section>

  );
}

export default Testimonios;
