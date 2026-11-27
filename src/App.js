// import Apresentacao from './components/Apresentacao';
// import CardDeServico from './components/CardDeServico';
// import ImagemGenerica from './assets/ImagemGenerica.jpeg';
import Apresentacao from './components/Apresentacao';
import Footer from './components/Footer';
import Servicos from './pages/Servicos';
import NavBar from './components/NavBar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Sobre from './pages/Sobre';

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <main>
        <Routes>
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/" element={<Home nomeDoUsuario="Newton" />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>

      <Footer />

    </BrowserRouter>



    // <div>
    //   <main>
       
    //     <Servicos/>

    //   </main>
    // </div>
  );
}

export default App;
