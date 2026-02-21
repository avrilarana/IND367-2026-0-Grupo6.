import { Calendar as CalendarIcon } from 'lucide-react';

export default function RegistrarVoluntario() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-[28px] font-bold text-[#6E3BFF] mb-2">Registrar voluntario</h2>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Gestionar</span> / <span className="text-[#6E3BFF]">Voluntario</span> / Registrar voluntario
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Nombre y apellidos del voluntario</label>
            <input 
              type="text" 
              placeholder="Ingresar el nombre y apellidos del voluntario" 
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">DNI / Documento Nacional de Identidad</label>
              <input 
                type="text" 
                placeholder="Ingresar el número de DNI" 
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Correo electrónico</label>
              <input 
                type="email" 
                placeholder="voluntario@ejemplo.com"
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Número de teléfono</label>
              <input 
                type="text" 
                placeholder="+51 900 000 000"
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Fecha de registro</label>
              <div className="relative">
                <input 
                  type="date" 
                  defaultValue="2026-02-18"
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] text-gray-700 bg-white appearance-none"
                />
                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Departamento / Área</label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
                <option value="">Seleccionar departamento</option>
                <option>Recursos Humanos</option>
                <option>Logística</option>
                <option>Comunicaciones</option>
                <option>Sistemas / TI</option>
                <option>Operaciones</option>
                <option>Atención al Cliente</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Tipo de actividad</label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
                <option value="">Seleccionar actividad</option>
                <option>Presencial</option>
                <option>Remoto</option>
                <option>Híbrido</option>
                <option>Campo / Terreno</option>
              </select>
            </div>
          </div>

          <div className="pt-8 flex justify-between">
            <button type="button" className="bg-[#6E3BFF] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors">
              Guardar
            </button>
            <button type="button" className="border border-[#6E3BFF] text-[#6E3BFF] px-6 py-2.5 rounded-md text-sm font-medium hover:bg-purple-50 transition-colors">
              Cancelar
            </button>
          </div>
        </form>
      </div>

      <div className="text-center text-xs text-gray-400 mt-8">
        © 2024 VolunTrack. Todos los derechos reservados.
      </div>
    </div>
  );
}
