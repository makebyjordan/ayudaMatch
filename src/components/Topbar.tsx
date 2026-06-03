import { 
  Search, 
  Bell, 
  HelpCircle, 
  Building, 
  Briefcase, 
  ChevronDown,
  UserCheck
} from 'lucide-react';
import { ClientCompany, Role } from '../types';

interface TopbarProps {
  appMode: 'empresa' | 'asesoria';
  setAppMode: (mode: 'empresa' | 'asesoria') => void;
  clients: ClientCompany[];
  selectedClientId: string;
  setSelectedClientId: (id: string) => void;
  role: Role;
  setRole: (role: Role) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Topbar({
  appMode,
  setAppMode,
  clients,
  selectedClientId,
  setSelectedClientId,
  role,
  setRole,
  searchQuery,
  setSearchQuery,
}: TopbarProps) {
  
  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shadow-sm">
      {/* Search Input / Left Area */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Buscar ayudas, convocatorias, clientes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Center Controls: Interactive Mode Switcher */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
        <button
          onClick={() => {
            setAppMode('empresa');
            // reset to first client context
            setSelectedClientId(clients[0].id);
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            appMode === 'empresa'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/55'
          }`}
        >
          <Building size={14} />
          <span>Modo Empresa</span>
        </button>
        <button
          onClick={() => setAppMode('asesoria')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            appMode === 'asesoria'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/55'
          }`}
        >
          <Briefcase size={14} />
          <span>Modo Asesoría</span>
        </button>
      </div>

      {/* Right Controls: Roles, Dropdowns, Switchers */}
      <div className="flex items-center gap-4">
        {/* Role Quick-Picker for demonstration */}
        <div className="flex items-center gap-1.5 border border-slate-200 bg-slate-50 px-3 py-1 rounded-lg">
          <UserCheck size={14} className="text-slate-500" />
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value as Role)}
            className="text-xs bg-transparent border-none text-slate-700 font-semibold focus:outline-none pr-1"
          >
            <option value="Admin">Rol: Admin</option>
            <option value="Owner">Rol: Owner</option>
            <option value="Consultor">Rol: Consultor</option>
            <option value="Usuario">Rol: Usuario</option>
            <option value="Viewer">Rol: Viewer</option>
          </select>
        </div>

        {/* Client Switcher (Dropdown only rendered in Modo Asesoría) */}
        {appMode === 'asesoria' && (
          <div className="relative group">
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                Cliente Activo:
              </span>
              <div className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100/80 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-lg font-sans text-xs font-extrabold cursor-pointer transition-all">
                <span>{currentClient.name}</span>
                <ChevronDown size={14} />
              </div>
            </div>
            
            {/* Hover drop menu structure with clear z-index */}
            <div className="absolute right-0 top-11 bg-white border border-slate-200 shadow-xl rounded-xl w-60 py-2 hidden group-hover:block z-50">
              <p className="px-3.5 py-1.5 text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                Seleccionar Empresa Cliente
              </p>
              {clients.map((cli) => (
                <button
                  key={cli.id}
                  onClick={() => setSelectedClientId(cli.id)}
                  className={`w-full text-left px-4 py-2.5 text-xs hover:bg-slate-50 flex flex-col transition-colors ${
                    selectedClientId === cli.id ? 'bg-indigo-50/60 font-bold border-l-4 border-indigo-600' : ''
                  }`}
                >
                  <span className="text-slate-800 font-semibold">{cli.name}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{cli.sector} • {cli.region}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {appMode === 'empresa' && (
          <div className="flex items-center gap-1.5 text-slate-800 border-l border-slate-200 pl-4 py-1">
            <span className="text-xs font-bold font-sans tracking-tight">Digital Horizon S.L.</span>
            <Building size={16} className="text-slate-400" />
          </div>
        )}

        {/* Informational Help Icon */}
        <button 
          title="Ayuda del sistema"
          className="text-slate-400 hover:text-indigo-600 transition-all p-1"
        >
          <HelpCircle size={20} />
        </button>

        {/* Alerts / Bell Indicator */}
        <button 
          title="Alertas importantes" 
          className="relative text-slate-400 hover:text-red-600 transition-all p-1"
        >
          <Bell size={20} />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-600 animate-ping"></span>
        </button>
      </div>
    </header>
  );
}
