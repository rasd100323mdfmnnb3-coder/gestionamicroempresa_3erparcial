import "./App.css";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import SobreNosotros from "./components/SobreNosotros";
import MisionVision from "./components/MisionVision";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />

      </main>

      <Footer />
    </>
  );
}

export default App;
