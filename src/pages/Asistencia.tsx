import { ChevronLeft, ChevronRight } from 'lucide-react';

const volunteers = [
  { id: 1, name: 'SHIJIN', code: 'SHIJIN(E/AAA/227)', area: 'STORE', attendance: Array(30).fill('P').map((v, i) => i < 4 ? 'A' : v), color: 'bg-blue-500' },
  { id: 2, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0006)', area: 'PLANNING & BILLING', attendance: Array(30).fill('P').map((v, i) => i % 7 === 2 ? 'T' : v), color: 'bg-pink-500' },
  { id: 3, name: 'SHIJIN E.XAMAN', code: 'SHIJIN(E.XAMAN/AA/141)', area: 'STORE', attendance: Array(30).fill('P'), color: 'bg-orange-500' },
  { id: 4, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0070)', area: 'PLANNING & BILLING', attendance: Array(30).fill('NA'), color: 'bg-green-600' },
  { id: 5, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0080)', area: 'PLANNING & BILLING', attendance: Array(30).fill('NA'), color: 'bg-yellow-500' },
  { id: 6, name: 'SHIJIN G.DILLIRAP', code: 'SHIJIN(E.G.DILLIRAP)', area: 'ADMIN', attendance: Array(30).fill('P').map((v, i) => i % 7 === 2 ? 'T' : v), color: 'bg-cyan-500' },
];

const days = ['Jue','Vie','Sáb','Dom','Lun','Mar','Mié','Jue','Vie','Sáb','Dom','Lun','Mar','Mié','Jue','Vie','Sáb','Dom','Lun','Mar','Mié','Jue','Vie','Sáb','Dom','Lun','Mar','Mié','Jue','Vie'];

export default function Asistencia() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-[28px] font-bold text-[#6E3BFF] mb-2">Registro de Asistencia</h2>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Track</span> / <span className="text-[#6E3BFF]">Asistencia</span> / Registro de Asistencia
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex gap-6 mb-6">
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Sede</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>Lima - San Miguel</option>
              <option>Lima - Miraflores</option>
              <option>Lima - Santiago de Surco</option>
              <option>Lima - La Molina</option>
            </select>
          </div>
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Grupo</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>A</option>
              <option>B</option>
              <option>C</option>
              <option>D</option>
            </select>
          </div>
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Mes</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>Febrero 2026</option>
              <option>Marzo 2026</option>
              <option>Abril 2026</option>
              <option>Mayo 2026</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="border border-[#6E3BFF] text-[#6E3BFF] px-6 py-2 rounded-md text-sm font-medium hover:bg-purple-50 transition-colors">
              Aceptar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-purple-50/50 text-xs text-gray-900 border-b border-gray-200">
                <th className="py-3 px-4 font-bold w-12">#</th>
                <th className="py-3 px-4 font-bold">Voluntario</th>
                <th className="py-3 px-4 font-bold">Área</th>
                {days.map((day, i) => (
                  <th key={i} className="py-2 px-1 font-bold text-center w-10">
                    <div className="flex flex-col items-center">
                      <span className="text-xs">{i + 1}</span>
                      <span className="text-[10px] font-normal text-gray-600">{day}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              {volunteers.map((vol, index) => (
                <tr key={vol.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900 font-medium">{index + 1}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 ${vol.color}`}>
                        {vol.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-xs">{vol.name}</div>
                        <div className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded mt-0.5 inline-block">{vol.code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="border border-gray-300 text-gray-600 text-[10px] px-2 py-1 rounded-full uppercase tracking-wider">
                      {vol.area}
                    </span>
                  </td>
                  {vol.attendance.map((status, i) => (
                    <td key={i} className="py-3 px-1 text-center">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold
                        ${status === 'A' ? 'bg-red-100 text-red-700' :
                          status === 'P' ? 'bg-green-100 text-green-700' :
                          status === 'T' ? 'bg-orange-100 text-orange-700' :
                          'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <div>Mostrando 1-6 de 50 voluntarios</div>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#6E3BFF] text-white">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50">4</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50">5</button>
            <span className="px-1">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50">15</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Leyenda de estatus</h3>
        <div className="flex gap-6 text-sm">
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-green-700"></span><span className="text-gray-600">Presente</span></div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-red-700"></span><span className="text-gray-600">Ausente</span></div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-orange-600"></span><span className="text-gray-600">Tardanza</span></div>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="bg-[#6E3BFF] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors">
          Guardar
        </button>
        <button className="bg-[#6E3BFF] text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors">
          Exportar
        </button>
      </div>
    </div>
  );
}
