import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import QuemSomos from "./sections/QuemSomos";
import Servicos from "./sections/Servicos";
import Nichos from "./sections/Nichos";
import ComoTrabalhamos from "./sections/ComoTrabalhamos";
import Diferenciais from "./sections/Diferenciais";
import Depoimentos from "./sections/Depoimentos";
import Tecnologias from "./sections/Tecnologias";
import Processo from "./sections/Processo";
import Precos from "./sections/Precos";
import FAQ from "./sections/FAQ";
import CTAFinal from "./sections/CTAFinal";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Stats />
        <QuemSomos />
        <Servicos />
        <Nichos />
        <ComoTrabalhamos />
        <Diferenciais />
        <Depoimentos />
        <Tecnologias />
        <Processo />
        <Precos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
