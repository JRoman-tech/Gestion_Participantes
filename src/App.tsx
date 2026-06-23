import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import './components/common.css';
import './pages/Participantes/Participantes.css';

import Dashboard from './pages/Dashboard/Dashboard';
import ParticipantesList from './pages/Participantes/ParticipantesList';
import ParticipanteForm from './pages/Participantes/ParticipanteForm';
import InfoAcademica from './pages/InfoAcademica/InfoAcademica';
import Trabajos from './pages/Trabajos/Trabajos';
import Documentos from './pages/Documentos/Documentos';
import Reportes from './pages/Reportes/Reportes';
import Configuracion from './pages/Configuracion/Configuracion';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/participantes" element={<ParticipantesList />} />
        <Route path="/participantes/nuevo" element={<ParticipanteForm />} />
        <Route path="/participantes/:id/editar" element={<ParticipanteForm />} />
        <Route path="/info-academica" element={<InfoAcademica />} />
        <Route path="/trabajos" element={<Trabajos />} />
        <Route path="/documentos" element={<Documentos />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
