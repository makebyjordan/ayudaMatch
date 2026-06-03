import { 
  TrendingUp, 
  Sparkles, 
  AlarmClock, 
  ListChecks, 
  FolderLock,
  ArrowRight,
  Info,
  CheckCircle2,
  AlertTriangle,
  FileBadge2
} from 'lucide-react';
import { ClientCompany, Grant, Application, AlertItem, CalendarEvent } from '../types';

interface DashboardProps {
  client: ClientCompany;
  applications: Application[];
  grants: Grant[];
  alerts: AlertItem[];
  events: CalendarEvent[];
  setTab: (tab: string) => void;
  setSelectedGrantId: (id: string | null) => void;
  onApplyGrant: (grant: Grant) => void;
}

export default function Dashboard({
  client,
  applications,
  grants,
  alerts,
  events,
  setTab,
  setSelectedGrantId,
  onApplyGrant
}: DashboardProps) {
  
  // Dynamic stats calculation for the active client
  const clientApps = applications.filter(a => a.companyId === client.id);
  const activeAppsCount = clientApps.filter(a => a.status !== 'Denegada' && a.status !== 'Cobrada').length;
  const potentialTotal = clientApps.reduce((acc, current) => acc + current.estimatedAmount, 0) || client.potentialAmount;
  
  // Top 3 best matched opportunities for this company based on their sector & criteria
  const compatibleGrants = grants
    .map(g => {
      // simulate score
      let score = 75;
      if (g.category.toLowerCase() === 'digitalización' && client.profile.needs.includes('Digitalización')) score = 98;
      else if (g.category.toLowerCase() === 'i+d' && client.profile.needs.includes('I+D')) score = 88;
      else if (g.category.toLowerCase() === 'sostenibilidad' && client.profile.needs.includes('Sostenibilidad')) score = 72;
      else if (g.category.toLowerCase() === 'maquinaria' && client.profile.needs.includes('Maquinaria')) score = 92;
      return { ...g, matchScore: score };
    })
    .sort((a,b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  // Filter alerts relevant to this client
  const clientAlerts = alerts.filter(a => !a.companyName || a.companyName === client.name).slice(0, 3);

  // Filter events relevant to this client
  const clientEvents = events.filter(e => !e.companyName || e.companyName === client.name).slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Info Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight font-sans">
            Dashboard de {client.name}
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Gestión de oportunidades de financiación pública activa para {client.profile.businessType || 'Pyme'}.
          </p>
        </div>
        <div className="p-2 border border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-mono rounded-lg">
          Última sincronización oficial: <span className="font-extrabold text-indigo-600">Hoy, 22:56:07 UTC</span>
        </div>
      </div>

      {/* KPI Stats Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
        
        {/* KPI 1 */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Importe Potencial
          </p>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-2xl font-black text-indigo-600 font-mono">
              {potentialTotal.toLocaleString('es-ES')}€
            </span>
            <span className="text-emerald-700 text-xs font-bold flex items-center">
              <TrendingUp size={12} className="mr-0.5" /> +12%
            </span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Ayudas Compatibles
          </p>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-2.5xl font-extrabold text-slate-800">
              {client.compatibleGrantsCount}
            </span>
            <Sparkles size={16} className="text-indigo-600" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Plazos Próximos
          </p>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-2.5xl font-extrabold text-rose-600">
              3
            </span>
            <AlarmClock size={16} className="text-rose-600 animate-pulse" />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Solicitudes Activas
          </p>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-2.5xl font-extrabold text-slate-800">
              {activeAppsCount}
            </span>
            <ListChecks size={16} className="text-indigo-600" />
          </div>
        </div>

        {/* KPI 5 */}
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Documentos Pendientes
          </p>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-2.5xl font-extrabold text-indigo-600">
              {client.pendingDocumentsCount}
            </span>
            <FolderLock size={16} className="text-amber-500" />
          </div>
        </div>

      </div>

      {/* Main Bento Layout Grid (Col-Span-12 on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left main area: Opportunities & Timeline (col-span-8) */}
        <section className="lg:col-span-8 space-y-8">
          
          {/* Mejores Oportunidades List */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-sans text-base font-bold text-slate-800">
                Mejores Oportunidades Detectadas por IA
              </h3>
              <button 
                onClick={() => setTab('ayudas')} 
                className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
              >
                <span>Ver todas</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {compatibleGrants.map((grant) => (
                <div 
                  key={grant.id} 
                  className="p-6 hover:bg-slate-50/60 transition-colors cursor-pointer group"
                  onClick={() => {
                    setSelectedGrantId(grant.id);
                    setTab('ayudas');
                  }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-sans text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-snug">
                        {grant.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">{grant.organism} • Categoría {grant.category}</p>
                    </div>
                    <div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        grant.matchScore >= 90 
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                      }`}>
                        {grant.matchScore}% de Compatibilidad
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                    {grant.description}
                  </p>

                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                    <div className="flex gap-4">
                      <div>
                        <p className="text-[9px] font-mono font-bold text-slate-400 uppercase">Cuantía Máxima</p>
                        <p className="text-sm font-black text-indigo-600 font-mono">{grant.maxAmount}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-mono font-bold text-slate-400 uppercase">Límite Solicitud</p>
                        <p className="text-sm font-bold text-red-600 font-mono">
                          {new Date(grant.deadline).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGrantId(grant.id);
                        }}
                        className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 font-sans transition-colors"
                      >
                        Ver Detalles
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyGrant(grant);
                        }}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-sm transition-all animate-bounce-subtle"
                      >
                        Aplicar Ahora
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline de Próximos Plazos */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-bold text-slate-800 mb-6">
              Timeline de Próximos Vencimientos
            </h3>
            
            <div className="relative ml-4 border-l-2 border-slate-200 space-y-8 pb-2">
              {clientEvents.map((event, index) => (
                <div key={event.id} className="relative pl-8">
                  {/* Timeline point indicator */}
                  <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ring-4 ${
                    index === 0 
                      ? 'bg-rose-500 ring-rose-100 animate-pulse' 
                      : index === 1 
                        ? 'bg-indigo-60 ring-indigo-50' 
                        : 'bg-slate-300 ring-slate-50'
                  }`} />
                  
                  <p className={`text-[10px] font-mono font-bold ${
                    index === 0 ? 'text-rose-600' : 'text-indigo-650'
                  } mb-1 uppercase tracking-tight`}>
                    {event.type} • {new Date(event.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                  </p>
                  
                  <h4 className="font-sans text-sm font-bold text-slate-800">
                    {event.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* Right main area: Profile completeness & Alerts (col-span-4) */}
        <aside className="lg:col-span-4 space-y-8">
          
          {/* Status del Perfil Completeness Widget (Matching Mockups) */}
          <div className="bg-indigo-900 text-white rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <FileBadge2 size={90} />
            </div>

            <h3 className="text-xs font-mono font-bold opacity-80 uppercase tracking-widest">
              Estado del Perfil
            </h3>
            
            <div className="flex items-baseline gap-2.5 mt-4">
              <span className="text-5xl font-black font-sans leading-tight">
                {client.profileCompletion}%
              </span>
              <span className="text-xs font-bold opacity-90 pb-2">Completado</span>
            </div>

            {/* Custom linear progress meter */}
            <div className="w-full bg-slate-100/25 h-1.5 rounded-full mt-4 mb-4">
              <div 
                className="bg-emerald-400 h-1.5 rounded-full transition-all duration-1000" 
                style={{ width: `${client.profileCompletion}%` }}
              />
            </div>

            {/* Checklist items dynamic */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs">
                <CheckCircle2 size={16} className="text-emerald-400 fill-emerald-400/10 shrink-0" />
                <span className="font-sans">CNAE y IAE validados tributariamente</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <CheckCircle2 size={16} className="text-emerald-400 fill-emerald-400/10 shrink-0" />
                <span className="font-sans">Cuentas anuales de 2024 cargadas</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs opacity-70">
                <div className="w-4 h-4 rounded-full border border-white/50 flex items-center justify-center text-[10px] shrink-0 font-bold">2</div>
                <span className="font-sans">Falta adjuntar Certificado AEAT</span>
              </div>
            </div>

            <button 
              onClick={() => setTab('perfil-empresa')}
              className="mt-6 w-full py-3 bg-white text-indigo-950 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors shadow-sm"
            >
              Completar Perfil
            </button>
          </div>

          {/* Alertas Recientes Widget */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-sans text-sm font-bold text-slate-800">
                Alertas Recientes
              </h3>
              <span className="bg-rose-100 text-rose-700 text-[9px] px-1.5 py-0.5 rounded-full font-black tracking-wider uppercase">
                {clientAlerts.length} Nuevas
              </span>
            </div>

            <div className="space-y-4">
              {clientAlerts.map((alert) => (
                <div 
                  key={alert.id}
                  className={`flex gap-3.5 p-4 border-l-4 rounded-r-lg transition-all ${
                    alert.priority === 'Crítica'
                      ? 'bg-rose-50 border-rose-500'
                      : alert.priority === 'Alta'
                        ? 'bg-amber-50 border-amber-500'
                        : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  <div className="shrink-0">
                    {alert.priority === 'Crítica' ? (
                      <AlertTriangle className="text-rose-600" size={16} />
                    ) : (
                      <Info className="text-indigo-650" size={16} />
                    )}
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold text-slate-800">
                      {alert.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expert Ad Call Banner */}
          <div className="relative h-48 rounded-xl overflow-hidden group shadow-sm border border-slate-200">
            <img 
              alt="Consultoría de subvenciones en España" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRGqR0Abw5meBVyKTS_pt-pHoQXbrqejwmvzm6_2VzLFLYtlKXDz9IeeBuKcum44sRRHExKc-GzrlgX77wo5KJbn2RR186YyfNIaNWiPDdVB6NgFJsuENI_LQMTsp5gyLCJKTbW46kRIKEElPG0HWlunmIcqtqH-Td8CeYN4BuVPQV33tIjBRVzU6rz6YNHh82ucDph_gq3F0crFIRBH5SHEsSusJ9xwbfPR9DTpd8FPegCHVd-URbmczARQ79YAXad8I5eoD6V0s"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient overlay matching Stitch aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
              <h4 className="font-sans text-sm font-bold text-white">
                ¿Necesitas un experto para redactar?
              </h4>
              <p className="text-[11px] text-slate-300 mt-1 mb-3 leading-relaxed">
                Nuestros asesores industriales revisan y validan tu memoria técnica de I+D y viabilidad para evitar denegaciones.
              </p>
              <button 
                onClick={() => setTab('buscador')}
                className="text-white text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all leading-none focus:outline-none"
              >
                <span>Descubrir planes</span>
                <ArrowRight size={14} className="text-emerald-400 mt-0.5" />
              </button>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
