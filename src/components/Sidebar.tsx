import { 
  LayoutDashboard, 
  User, 
  Sparkles, 
  Search, 
  KanbanSquare, 
  FolderClosed, 
  CalendarDays, 
  BellRing, 
  BrainCircuit, 
  UsersRound, 
  Settings 
} from 'lucide-react';
import { Role } from '../types';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  appMode: 'empresa' | 'asesoria';
  role: Role;
  selectedClientId: string;
  clientName: string;
}

export default function Sidebar({ 
  currentTab, 
  setTab, 
  appMode, 
  role, 
  selectedClientId, 
  clientName 
}: SidebarProps) {
  
  // Navigation tabs matching sidebar
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'perfil-empresa', label: 'Profile', icon: User },
    { id: 'ayudas', label: 'Recommended Grants', icon: Sparkles, badge: '12' },
    { id: 'buscador', label: 'Grant Finder', icon: Search },
    { id: 'solicitudes', label: 'My Applications', icon: KanbanSquare },
    { id: 'documentos', label: 'Documents', icon: FolderClosed },
    { id: 'calendario', label: 'Calendar', icon: CalendarDays },
    { id: 'alertas', label: 'Alerts', icon: BellRing },
    { id: 'borradores-ia', label: 'AI Drafts', icon: BrainCircuit },
    ...(appMode === 'asesoria' ? [{ id: 'clientes', label: 'Client Management', icon: UsersRound }] : []),
    { id: 'configuracion', label: 'Settings', icon: Settings }
  ];

  return (
    <aside 
      className="fixed left-0 top-0 h-screen w-[280px] bg-white border-r border-slate-200 flex flex-col py-6 px-4 z-40"
      id="sidebar-navigation"
    >
      {/* Branding Header Area */}
      <div className="mb-8 px-2 flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold italic shadow-sm">AM</div>
        <div>
          <h1 className="font-sans text-lg tracking-tight font-bold text-slate-800 leading-none">
            AyudaMatch <span className="text-indigo-600">IA</span>
          </h1>
          <p className="text-[9px] font-mono tracking-wider font-semibold text-slate-400 uppercase mt-0.5">
            Grants &amp; Funding
          </p>
        </div>
      </div>

      {/* Main Tab Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-bold border-r-4 border-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon 
                  size={18} 
                  className={`transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? 'text-indigo-650' : 'text-slate-400 group-hover:text-slate-600'
                  }`} 
                />
                <span className="font-sans text-sm font-medium">{item.label}</span>
              </div>
              {item.badge && !isActive && (
                <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Active Mode indicator warning */}
      <div className="mt-4 p-3 bg-slate-50 border border-slate-200/60 rounded-xl mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold text-indigo-900 uppercase tracking-widest">
            {appMode === 'asesoria' ? 'Modo Asesoría' : 'Empresa Única'}
          </span>
          <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
        </div>
        <p className="text-[11px] text-slate-500 leading-tight">
          {appMode === 'asesoria' 
            ? `Viendo cliente: ${clientName || "Seleccionado"}` 
            : `Gestión directa: Rol ${role}`
          }
        </p>
      </div>

      {/* User Session Footer Block */}
      <div className="pt-4 border-t border-slate-100 bg-white flex items-center gap-3 px-1">
        {appMode === 'asesoria' ? (
          <>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold shadow-sm">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="font-sans text-xs font-bold text-slate-800 tracking-tight leading-3 truncate">
                Javier Domínguez
              </p>
              <p className="font-mono text-[10px] text-slate-400 mt-1 uppercase leading-3 font-semibold">
                Consultoría Demo
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shadow-sm">
              AM
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="font-sans text-xs font-bold text-slate-800 tracking-tight leading-3 truncate">
                Alex Martinez
              </p>
              <p className="font-mono text-[10px] text-emerald-600 mt-1 uppercase leading-3 font-semibold">
                Plan Premium
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
