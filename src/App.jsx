
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Orcamento from "./pages/Orcamento";
import Portfolio from "./pages/Portfolio";
import Sobre from "./pages/Sobre";
import Tecnologias from "./pages/Tecnologias";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Sobre />
        <Tecnologias />
        <Portfolio />
        <Orcamento />
      </main>
      <Footer />
    </>
  );
}

export default App;
