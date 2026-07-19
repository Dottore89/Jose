import { Routes, Route } from "react-router-dom";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Privacidad from "./components/Política de privacidad";
import Legal from "./components/Aviso legal";
import NotFound from "./components/NotFound";
import Suscrito from "./components/Suscripción exitosa";
import Masterclass from "./components/Masterclass";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/masterclass" element={<Masterclass />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/suscrito" element={<Suscrito />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
