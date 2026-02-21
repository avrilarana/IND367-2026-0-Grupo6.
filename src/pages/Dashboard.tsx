import { BarChart3, Users, Calendar, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-[28px] font-bold text-[#6E3BFF] mb-2">Dashboard</h2>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Analizar</span> / <span className="text-[#6E3BFF]">Dashboard</span> / Vista general
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-[#6E3BFF]" />
            </div>
            <span className="text-sm font-medium text-green-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +12%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Total Voluntarios</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">1,248</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-green-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +5%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Actividades Activas</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">34</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm font-medium text-red-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1 rotate-180" />
              -2%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Tasa de Asistencia</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">87%</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-green-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +18%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Nuevos Registros</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">156</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Resumen de Actividades Recientes</h3>
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
          <p className="text-gray-500">Gráfico de actividades (Placeholder)</p>
        </div>
      </div>
    </div>
  );
}
