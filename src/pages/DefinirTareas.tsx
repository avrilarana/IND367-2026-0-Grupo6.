import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';

const initialTasks = [
  { id: 1, name: 'SHIJIN', code: 'SHIJIN(E/AAA/227)', rol: 'Apoyo', actividad: 'Registro de ingreso', horario: '17:00 - 19:00', estado: 'Asignado', color: 'bg-blue-500' },
  { id: 2, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0006)', rol: 'Logística', actividad: 'Entrega de materi...', horario: '18:00 - 20:00', estado: 'Pendiente', color: 'bg-pink-500' },
  { id: 3, name: 'SHIJIN E.XAMAN', code: 'SHIJIN(E.XAMAN/AA/141)', rol: 'Asistente', actividad: 'Guía de participa...', horario: '17:00 - 20:00', estado: 'Asignado', color: 'bg-orange-500' },
  { id: 4, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0070)', rol: 'Logística', actividad: 'Control de asiste...', horario: '17:00 - 19:00', estado: 'Asignado', color: 'bg-green-600' },
  { id: 5, name: 'SHIJIN E.RAJITH', code: 'SHIJIN(E.RAJITH/F0080)', rol: 'Coordinador', actividad: 'Sin tarea asignada', horario: '17:00 - 20:00', estado: 'Sin tarea', color: 'bg-yellow-500' },
  { id: 6, name: 'SHIJIN G.DILLIRAP', code: 'SHIJIN(E.G.DILLIRAP)', rol: 'Apoyo', actividad: 'Registro de ingreso', horario: '19:00 - 20:00', estado: 'Asignado', color: 'bg-cyan-500' },
];

export default function DefinirTareas() {
  const [tasks, setTasks] = useState(initialTasks);

  const handleStatusChange = (id: number, newStatus: string) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, estado: newStatus } : task
      )
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-[28px] font-bold text-[#6E3BFF]">Definir tareas</h2>
        <Link 
          to={ROUTES.CREAR_ACTIVIDAD}
          className="bg-[#6E3BFF] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Crear actividad
        </Link>
      </div>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Gestionar</span> / <span className="text-[#6E3BFF]">Tareas</span> / Definir tareas
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex gap-6">
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Sede</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>Lima - San Miguel</option>
              <option>Lima - Miraflores</option>
              <option>Lima - Santiago de Surco</option>
            </select>
          </div>
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Evento</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>Ponencia Estruct...</option>
              <option>Taller de Liderazgo</option>
              <option>Feria de Voluntariado</option>
              <option>Campaña de Salud</option>
            </select>
          </div>
          <div className="flex-1 max-w-[240px]">
            <label className="block text-sm font-medium text-gray-900 mb-2">Horario</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white">
              <option>17:00 - 20:00</option>
              <option>09:00 - 12:00</option>
              <option>14:00 - 17:00</option>
              <option>18:00 - 21:00</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="border border-[#6E3BFF] text-[#6E3BFF] px-6 py-2 rounded-md text-sm font-medium hover:bg-purple-50 transition-colors">
              Aceptar
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-purple-50/50 text-xs text-gray-900 border-b border-gray-200">
                <th className="py-3 px-4 font-bold w-12">#</th>
                <th className="py-3 px-4 font-bold">Voluntario</th>
                <th className="py-3 px-4 font-bold">Rol</th>
                <th className="py-3 px-4 font-bold">Actividad asignada</th>
                <th className="py-3 px-4 font-bold">Horario asignado</th>
                <th className="py-3 px-4 font-bold">Estado</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {tasks.map((task, index) => (
                <tr key={task.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900 font-medium">{index + 1}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 ${task.color}`}>
                        {task.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-xs">{task.name}</div>
                        <div className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded mt-0.5 inline-block">{task.code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <select className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] bg-white appearance-none">
                      <option>{task.rol}</option>
                      <option>Apoyo</option>
                      <option>Logística</option>
                      <option>Asistente</option>
                      <option>Coordinador</option>
                      <option>Moderador</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <select className={`w-full border border-gray-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] bg-white appearance-none ${task.actividad === 'Sin tarea asignada' ? 'text-gray-400' : 'text-gray-700'}`}>
                      <option>{task.actividad}</option>
                      <option>Registro de ingreso</option>
                      <option>Entrega de materiales</option>
                      <option>Guía de participantes</option>
                      <option>Control de asistencia</option>
                      <option>Soporte técnico</option>
                      <option>Sin tarea asignada</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <select className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] bg-white appearance-none">
                      <option>{task.horario}</option>
                      <option>09:00 - 11:00</option>
                      <option>11:00 - 13:00</option>
                      <option>14:00 - 16:00</option>
                      <option>16:00 - 18:00</option>
                      <option>17:00 - 19:00</option>
                      <option>18:00 - 20:00</option>
                      <option>19:00 - 21:00</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <select 
                      value={task.estado}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className={`w-full px-3 py-1.5 rounded text-xs text-center border cursor-pointer focus:outline-none appearance-none
                        ${task.estado === 'Asignado' ? 'bg-green-50 text-green-700 border-green-200' :
                          task.estado === 'Pendiente' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                          'bg-red-50 text-red-700 border-red-200'
                        }`}
                    >
                      <option value="Asignado">Asignado</option>
                      <option value="Pendiente">Pendiente</option>
                      <option value="Sin tarea">Sin tarea</option>
                    </select>
                  </td>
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
    </div>
  );
}
