/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from './routes';
import MainLayout from './layouts/MainLayout';
import Asistencia from './pages/Asistencia';
import DefinirTareas from './pages/DefinirTareas';
import CrearActividad from './pages/CrearActividad';
import RegistrarVoluntario from './pages/RegistrarVoluntario';
import Dashboard from './pages/Dashboard';
import Reporte from './pages/Reporte';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.ASISTENCIA} replace />} />
          <Route path={ROUTES.ASISTENCIA} element={<Asistencia />} />
          <Route path={ROUTES.DEFINIR_TAREAS} element={<DefinirTareas />} />
          <Route path={ROUTES.CREAR_ACTIVIDAD} element={<CrearActividad />} />
          <Route path={ROUTES.REGISTRAR_VOLUNTARIO} element={<RegistrarVoluntario />} />
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.REPORTE} element={<Reporte />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
