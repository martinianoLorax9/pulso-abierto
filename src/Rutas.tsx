import { Routes, Route } from 'react-router-dom';

import PaginaConsulta from './pages/PaginaConsulta';
import PaginaDetalle from './pages/PaginaDetalle';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada';

function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<PaginaConsulta />} />

      <Route
        path="/criptomonedas/:id"
        element={<PaginaDetalle />}
      />

      <Route path="*" element={<PaginaNoEncontrada />} />
    </Routes>
  );
}

export default Rutas;