import { 
  UsersRound, 
  ChevronRight, 
  Building2, 
  TrendingUp, 
  Sparkles, 
  ListTodo, 
  UserSquare, 
  Mail, 
  MapPin, 
  Clock,
  ArrowRight,
  ShieldCheck,
  Percent
} from 'lucide-react';
import { ClientCompany } from '../types';

interface ClientsScreenProps {
  clients: ClientCompany[];
  selectedClientId: string;
  setSelectedClientId: (id: string) => void;
  setTab: (tab: string) => void;
}

export default function ClientsScreen({
  clients,
  selectedClientId,
  setSelectedClientId,
  setTab
}: ClientsScreenProps) {

  // Sum portfolios stats
  const totalClientsCount = clients.length;
  const collectivePotentialAmount = clients.reduce((sum, c) => sum + c.potentialAmount, 0);
  const averageProfilePercent = Math.round(
    clients.reduce((sum, c) => sum + c.profileCompletion, 0) / clients.length
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Title Header */}
      <div>
        <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
          <span>Área de la Gestoría</span>
          <ChevronRight size={12} />
          <span>Cartera de Clientes Activos</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
          Gestión de Clientes
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Carpetas corporativas operativas asociadas a tu red de consultores. Selecciona una empresa para gestionar y rellenar expedientes de minimis.
        </p>
      </div>

      {/* Portfolio overview statistics row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center font-extrabold shrink-0">
            <UsersRound size={22} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider leading-none">Cuentas Registradas</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{totalClientsCount}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-extrabold shrink-0">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider leading-none">Pipe Multiproyecto Potencial</p>
            <p className="text-2xl font-black text-indigo-650 mt-1">{collectivePotentialAmount.toLocaleString('es-ES')}€</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center font-extrabold shrink-0">
            <Percent size={22} />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider leading-none">Salud Media Perfiles</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{averageProfilePercent}%</p>
          </div>
        </div>
      </div>

      {/* Grid of Client Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {clients.map((cli) => {
          const isActivelySelected = cli.id === selectedClientId;
          return (
            <div 
              key={cli.id}
              id={`client-card-${cli.id}`}
              className={`bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between transition-all duration-300 ${
                isActivelySelected 
                  ? 'border-indigo-600 ring-2 ring-indigo-600/15' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header profile of client card */}
              <div className="p-6 border-b border-slate-100">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                      <Building2 size={18} className="text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-extrabold text-slate-800 leading-snug">
                        {cli.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{cli.sector} • CIF {cli.cif}</p>
                    </div>
                  </div>
                  
                  {isActivelySelected && (
                    <span className="bg-indigo-600 text-white text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                      En pantalla
                    </span>
                  )}
                </div>

                {/* Region / Consultant details row */}
                <div className="flex gap-4 mt-4 text-[10px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} /> {cli.region}
                  </span>
                  <span className="flex items-center gap-1">
                    <UserSquare size={11} /> {cli.internalConsultant}
                  </span>
                </div>
              </div>

              {/* Middle KPIs stats */}
              <div className="p-6 bg-slate-50/50 border-b border-slate-100 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[8px] font-mono text-slate-400 uppercase font-black leading-none mt-0.5">Potencial Estimado</span>
                  <p className="text-sm font-black text-indigo-600 font-mono mt-1.5">{cli.potentialAmount.toLocaleString('es-ES')} €</p>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-slate-400 uppercase font-black leading-none mt-0.5">Perfil Completado</span>
                  <p className="text-sm font-bold text-slate-800 mt-1.5">{cli.profileCompletion}%</p>
                </div>
              </div>

              {/* Bottom stats checklists */}
              <div className="p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Sparkles size={13} className="text-indigo-600" /> Ayudas Compatibles</span>
                    <strong className="text-slate-800">{cli.compatibleGrantsCount}</strong>
                  </div>

                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1"><ListTodo size={13} className="text-emerald-700" /> Solicitudes Activas</span>
                    <strong className="text-slate-800">{cli.activeApplicationsCount}</strong>
                  </div>

                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Clock size={13} className="text-rose-500" /> Plazo Urgente</span>
                    <strong className="text-rose-600 font-mono">
                      {cli.urgentDeadline 
                        ? new Date(cli.urgentDeadline).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) 
                        : "Sin plazos cortos"
                      }
                    </strong>
                  </div>
                </div>

                {/* Swap Client workspace trigger actions */}
                <button
                  onClick={() => {
                    setSelectedClientId(cli.id);
                    setTab('dashboard'); // take advisor back to dashboard to start examining
                  }}
                  className={`w-full py-2.5 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 focus:outline-none transition-all ${
                    isActivelySelected
                      ? 'bg-indigo-50 text-indigo-700 font-black border border-indigo-100'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                  }`}
                >
                  <span>{isActivelySelected ? 'Examinando Ficha' : 'Gestionar Cliente'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Advisory policy warning info banner */}
      <div className="p-5 border border-indigo-100 bg-indigo-50/70 rounded-xl flex gap-3 text-indigo-900">
        <ShieldCheck className="text-indigo-650 shrink-0 mt-0.5" size={20} />
        <div>
          <h4 className="text-xs font-black font-sans uppercase tracking-tight">Política de Privacidad y Claves de Gestorías</h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Como usuario con rol <strong className="text-indigo-950">Consultor / Asesor Senior</strong>, estás facultado para subir y reemplazar balances fiscales, solicitar resoluciones en nombre de tus pymes, y redactar borradores automáticos de memoria técnica ilimitados utilizando las claves de API del servidor.
          </p>
        </div>
      </div>

    </div>
  );
}
