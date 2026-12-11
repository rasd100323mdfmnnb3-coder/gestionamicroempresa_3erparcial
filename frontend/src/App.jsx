import Header from './components/Header'
import Navbar from './components/Navbar'
import Inicio from './components/Inicio'
import SobreNosotros from './components/SobreNosotros'
import MisionVision from './components/MisionVision'
import Productos from './components/Productos'
import Clientes from './components/Clientes'
import Galeria from './components/Galeria'
import Testimonios from './components/Testimonios'
import Contacto from './components/Contacto'
import RedesSociales from './components/RedesSociales'
import Privacidad from './components/Privacidad'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header />
      <Navbar />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />
        <Galeria />
        <Productos />
        <Clientes />
        <Testimonios />
        <Contacto />
        <RedesSociales />
        <Privacidad />
      </main>

      <Footer />
    </div>
  )
}

export default App
