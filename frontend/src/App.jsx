import "./App.css";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import SobreNosotros from "./components/SobreNosotros";
import MisionVision from "./components/MisionVision";
import Footer from "./components/Footer";
import Productos from "./components/Productos";
import Galeria from "./components/Galeria";
import Testimonios from "./components/Testimonios";
import Contacto from "./components/Contacto";
import RedesSociales from "./components/RedesSociales";

function App() {
  return (
    <>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />
        <Productos />
        <Galeria />
        <Testimonios />
        <Contacto />
        <RedesSociales />
      </main>

      <Footer />
    </>
  );
}

export default App;
