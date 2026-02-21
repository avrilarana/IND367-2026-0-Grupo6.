import { useState, useRef, useEffect } from 'react';
import { Menu, ChevronDown, User, Settings, Shield, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';

interface TopbarProps {
  onToggle: () => void;
}

export default function Topbar({ onToggle }: TopbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-14 bg-[#6E3BFF] flex items-center justify-between px-4 text-white shrink-0 shadow-sm z-20 relative">
      <div className="flex items-center">
        <button 
          onClick={onToggle}
          className="p-2 hover:bg-white/10 rounded-md mr-4 transition-colors cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold tracking-wide">VolunTrack</h1>
      </div>

      <div className="relative" ref={dropdownRef}>
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-3 p-1.5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
        >
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold leading-none">Carlos Mendoza</p>
            <p className="text-[10px] text-purple-200 mt-1">Administrador</p>
          </div>
          <div className="w-8 h-8 rounded-full border-2 border-white/20 overflow-hidden bg-white/10">
            <img 
              src="https://picsum.photos/seed/user123/100/100" 
              alt="User profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <ChevronDown className={`w-4 h-4 text-purple-200 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 text-gray-700 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-2 border-b border-gray-50 mb-1">
              <p className="text-xs font-bold text-gray-900">Cuenta</p>
            </div>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors">
              <User className="w-4 h-4 text-gray-400" />
              Mi Perfil
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors">
              <Settings className="w-4 h-4 text-gray-400" />
              Configuración
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors">
              <Shield className="w-4 h-4 text-gray-400" />
              Seguridad
            </button>
            <div className="my-1 border-t border-gray-50"></div>
            <Link 
              to={ROUTES.LOGIN}
              className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              onClick={() => setIsDropdownOpen(false)}
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
