import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-6xl font-bold text-[#6E3BFF] mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Página no encontrada</p>
      <Link 
        to={ROUTES.ASISTENCIA} 
        className="bg-[#6E3BFF] text-white px-6 py-3 rounded-md font-medium hover:bg-[#5b2de6] transition-colors"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
