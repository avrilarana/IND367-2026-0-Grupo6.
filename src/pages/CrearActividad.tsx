import { Calendar as CalendarIcon } from 'lucide-react';

export default function CrearActividad() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-[28px] font-bold text-[#6E3BFF] mb-2">Crear actividad</h2>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Gestionar</span> / <span className="text-[#6E3BFF]">Actividades</span> / Crear actividad
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Nombre de actividad</label>
            <input 
              type="text" 
              placeholder="Ingresar el nombre de la actividad" 
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Descripción de la actividad</label>
            <textarea 
              placeholder="Ingresar una pequeña descripción de la actividad" 
              rows={4}
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Responsable de actividad</label>
            <input 
              type="text" 
              placeholder="Ingresar la organización o persona responsable" 
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] placeholder-gray-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Sede</label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
                <option value="">Seleccionar sede</option>
                <option>Lima - San Miguel</option>
                <option>Lima - Miraflores</option>
                <option>Lima - Santiago de Surco</option>
                <option>Lima - La Molina</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Cantidad de voluntarios</label>
              <input 
                type="number" 
                defaultValue={3}
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] text-gray-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Fecha de inicio</label>
              <div className="relative">
                <input 
                  type="date" 
                  defaultValue="2020-05-06"
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] text-gray-700 bg-white appearance-none"
                />
                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Fecha de fin</label>
              <div className="relative">
                <input 
                  type="date" 
                  defaultValue="2020-05-06"
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] text-gray-700 bg-white appearance-none"
                />
                <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="pt-8 flex justify-between">
            <button type="button" className="border border-[#6E3BFF] text-[#6E3BFF] px-6 py-2.5 rounded-md text-sm font-medium hover:bg-purple-50 transition-colors">
              Cancelar
            </button>
            <button type="button" className="bg-[#6E3BFF] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
