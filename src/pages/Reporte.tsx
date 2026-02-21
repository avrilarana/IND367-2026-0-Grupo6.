import { useState, useRef, useEffect } from 'react';
import { Download, Filter, ChevronDown, FileText, Clock, MapPin, CheckCircle2 } from 'lucide-react';

export default function Reporte() {
  const [reportType, setReportType] = useState('Asistencia General');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const reportOptions = [
    { name: 'Asistencia General', icon: FileText },
    { name: 'Horas de Voluntariado', icon: Clock },
    { name: 'Desempeño por Sede', icon: MapPin },
    { name: 'Actividades Completadas', icon: CheckCircle2 },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [isLoading, setIsLoading] = useState(false);

  const handleGeneratePreview = () => {
    setIsLoading(true);
    // Simulate a small delay for loading
    setTimeout(() => {
      setShowPreview(true);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-[28px] font-bold text-[#6E3BFF]">Reportes</h2>
        <button className="bg-[#6E3BFF] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-colors flex items-center gap-2">
          <Download className="w-4 h-4" />
          Exportar Reporte
        </button>
      </div>
      <div className="text-sm text-gray-500 mb-8">
        <span className="text-[#6E3BFF]">Analizar</span> / <span className="text-[#6E3BFF]">Reporte</span> / Generar reporte
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <Filter className="w-5 h-5 text-gray-400" />
          <h3 className="text-sm font-bold text-gray-900">Filtros de Reporte</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative" ref={dropdownRef}>
            <label className="block text-sm font-medium text-gray-900 mb-2">Tipo de Reporte</label>
            <button 
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] bg-white transition-all"
            >
              <span className="flex items-center gap-2">
                {(() => {
                  const Icon = reportOptions.find(opt => opt.name === reportType)?.icon;
                  return Icon ? <Icon className="w-4 h-4 text-[#6E3BFF]" /> : null;
                })()}
                {reportType}
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute z-30 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg py-1 animate-in fade-in slide-in-from-top-1 duration-200">
                {reportOptions.map((option) => (
                  <button
                    key={option.name}
                    onClick={() => {
                      setReportType(option.name);
                      setIsDropdownOpen(false);
                      setShowPreview(false); // Reset preview when filter changes
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-purple-50 transition-colors ${reportType === option.name ? 'text-[#6E3BFF] bg-purple-50 font-medium' : 'text-gray-700'}`}
                  >
                    <option.icon className={`w-4 h-4 ${reportType === option.name ? 'text-[#6E3BFF]' : 'text-gray-400'}`} />
                    {option.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-gray-900 mb-2">Fecha Inicio</label>
            <div className="relative">
              <input 
                type="date" 
                onChange={() => setShowPreview(false)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white"
              />
              <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-gray-900 mb-2">Fecha Fin</label>
            <div className="relative">
              <input 
                type="date" 
                onChange={() => setShowPreview(false)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#6E3BFF] focus:border-[#6E3BFF] appearance-none bg-white"
              />
              <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <button 
            type="button"
            onClick={handleGeneratePreview}
            disabled={isLoading}
            className={`bg-[#6E3BFF] text-white px-8 py-2.5 rounded-md text-sm font-medium hover:bg-[#5b2de6] transition-all shadow-sm active:scale-95 flex items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Filter className="w-4 h-4" />
            )}
            {isLoading ? 'Generando...' : 'Generar Vista Previa'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {!showPreview ? (
          <div className="h-96 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No hay datos para mostrar</h3>
            <p className="text-sm text-gray-500 max-w-sm">
              Selecciona los filtros arriba y haz clic en "Generar Vista Previa" para ver los resultados del reporte.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Vista Previa: {reportType}</h3>
              <span className="text-xs text-gray-400">Generado el 20/02/2026</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
                    <th className="py-3 px-4 font-semibold">Sede</th>
                    <th className="py-3 px-4 font-semibold">Voluntarios</th>
                    <th className="py-3 px-4 font-semibold">Horas Totales</th>
                    <th className="py-3 px-4 font-semibold">Estado</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium">San Miguel</td>
                    <td className="py-4 px-4">124</td>
                    <td className="py-4 px-4">450h</td>
                    <td className="py-4 px-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">COMPLETO</span></td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium">Miraflores</td>
                    <td className="py-4 px-4">89</td>
                    <td className="py-4 px-4">320h</td>
                    <td className="py-4 px-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">COMPLETO</span></td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium">Surco</td>
                    <td className="py-4 px-4">156</td>
                    <td className="py-4 px-4">580h</td>
                    <td className="py-4 px-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-[10px] font-bold">EN PROCESO</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
