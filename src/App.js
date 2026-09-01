import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Hero from "./sections/Hero";
import QuemSomos from "./sections/QuemSomos";
import Servicos from "./sections/Servicos";
import ComoTrabalhamos from "./sections/ComoTrabalhamos";
import Precos from "./sections/Precos";
import FAQ from "./sections/FAQ";
import CTAFinal from "./sections/CTAFinal";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <QuemSomos />
        <Servicos />
        <ComoTrabalhamos />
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
