function Productos() {
  return (
    <section id="productos" className="seccion">
      <h2>Nuestros Productos y Servicios</h2>
      <p>
        El servicio principal a destacar son las impresiones y copias, debido a
        la alta demanda estudiantil. También contamos con recepción de pedidos y
        archivos PDF mediante WhatsApp para agilizar la entrega en mostrador.
      </p>

      <h3>Ubicación en el Mapa (junto a CECYTEM La Paz)</h3>
      <div className="contenedor-multimedia">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235.2415692335173!2d-98.94928471630118!3d19.374992629548636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e2411ced50bd%3A0x3e858f9a98a7923f!2sCECyTEM%20La%20Paz!5e0!3m2!1sen!2smx!4v1793844789590!5m2!1sen!2smx"
          title="Mapa de ubicación junto a CECYTEM La Paz"
        />
      </div>

      <p>
        Contamos con artículos escolares de uso diario, copias, impresiones y
        envío previo de archivos PDF por WhatsApp para entrega rápida.
      </p>

      <br></br>

        <h3>Lista de Productos y Precios</h3>
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Descripción</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cuaderno Profesional</td>
              <td>100 hojas de raya o cuadro</td>
              <td>$35.00</td>
            </tr>
            <tr>
              <td>Caja de Colores</td>
              <td>12 piezas de madera</td>
              <td>$65.00</td>
            </tr>
            <tr>
              <td>Bolígrafo Azul</td>
              <td>Punto mediano</td>
              <td>$7.00</td>
            </tr>
            <tr>
              <td>Juego Geométrico</td>
              <td>Incluye regla, escuadras y transportador</td>
              <td>$45.00</td>
            </tr>
          </tbody>
        </table>

     
    </section>
  );
}

export default Productos;
