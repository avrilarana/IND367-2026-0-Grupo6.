import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, LayoutDashboard, FileText, ClipboardList, User, LogOut, ListTodo } from 'lucide-react';
import { ROUTES } from '../routes';

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    {
      section: 'TRACK',
      items: [
        { name: 'Asistencia', path: ROUTES.ASISTENCIA, icon: CalendarCheck },
      ],
    },
    {
      section: 'ANALIZAR',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Reporte', path: '/reporte', icon: FileText },
      ],
    },
    {
      section: 'GESTIONAR',
      items: [
        { name: 'Tareas', path: ROUTES.DEFINIR_TAREAS, icon: ListTodo },
        { name: 'Actividades', path: ROUTES.CREAR_ACTIVIDAD, icon: ClipboardList },
        { name: 'Voluntario', path: ROUTES.REGISTRAR_VOLUNTARIO, icon: User },
      ],
    },
    {
      section: 'SALIR',
      items: [
        { name: 'Cerrar sesión', path: '/login', icon: LogOut },
      ],
    },
  ];

  return (
    <aside 
      className={`bg-white border-r border-gray-200 flex flex-col h-full shrink-0 shadow-sm z-10 relative overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="flex-1 overflow-y-auto py-6 overflow-x-hidden">
        {navItems.map((group, idx) => (
          <div key={idx} className="mb-6">
            <h3 
              className={`px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 whitespace-nowrap transition-opacity duration-300 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {group.section}
            </h3>
            <ul>
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={`flex items-center px-6 py-3 text-sm font-medium transition-colors relative group ${
                        isActive
                          ? 'text-[#6E3BFF] bg-purple-50/50'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0 text-[#6E3BFF]" />
                      
                      <span
                        className={`ml-3 whitespace-nowrap transition-all duration-300 ${
                          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
                        }`}
                      >
                        {item.name}
                      </span>

                      {!isOpen && (
                        <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                          {item.name}
                        </div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
