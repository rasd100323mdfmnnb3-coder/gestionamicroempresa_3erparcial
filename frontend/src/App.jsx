import "./App.css";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import SobreNosotros from "./components/SobreNosotros";
import MisionVision from "./components/MisionVision";
import Footer from "./components/Footer";
import Productos from "./components/Productos";
import Galeria from "./components/Galeria";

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
      </main>

      <Footer />
    </>
  );
}

export default App;
