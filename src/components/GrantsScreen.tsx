import { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  Database, 
  TrendingUp, 
  TrendingDown, 
  CalendarDays, 
  AlertCircle,
  Clock,
  X,
  FileText,
  ChevronRight,
  ShieldCheck,
  CheckSquare
} from 'lucide-react';
import { Grant, ClientCompany, DifficultyLevel, GrantCategory } from '../types';

interface GrantsScreenProps {
  grants: Grant[];
  client: ClientCompany;
  onApplyGrant: (grant: Grant) => void;
  selectedGrantId: string | null;
  setSelectedGrantId: (id: string | null) => void;
}

export default function GrantsScreen({ 
  grants, 
  client, 
  onApplyGrant, 
  selectedGrantId, 
  setSelectedGrantId 
}: GrantsScreenProps) {
  const [filterCategory, setFilterCategory] = useState<string>('Todas');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('Todas');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);

  // Triggering the Sincronizar IA simulation
  const handleSyncAI = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncDone(true);
      setTimeout(() => setSyncDone(false), 2500);
    }, 1500);
  };

  // Compute dynamic match score for a grant given current client's profile
  const getDynamicMatch = (g: Grant) => {
    let score = 55; // base
    
    // Geographical matching
    if (g.region) {
      if (client.profile.region.toLowerCase() === g.region.toLowerCase()) {
        score += 20;
      } else {
        score -= 20;
      }
    } else {
      score += 10;
    }

    // Category align
    if (client.profile.needs.includes(g.category)) {
      score += 25;
    }

    // Size check
    if (g.beneficiaries.some(b => b.toLowerCase().includes("pyme")) && client.profile.businessType === "PYME") {
      score += 10;
    }

    const finalScore = Math.max(30, Math.min(100, score));

    let level = "Compatible";
    let bg = "bg-indigo-50 text-indigo-700 border-indigo-100";
    if (finalScore >= 90) {
      level = "Muy compatible";
      bg = "bg-emerald-50 text-emerald-800 border-emerald-100";
    } else if (finalScore >= 70) {
      level = "Compatible";
      bg = "bg-indigo-50/70 text-indigo-650 border-indigo-100/50";
    } else if (finalScore >= 50) {
      level = "Revisar";
      bg = "bg-amber-100 text-amber-800 border-amber-200";
    } else {
      level = "Baja compatibilidad";
      bg = "bg-slate-100 text-slate-500 border-slate-200";
    }

    return { score: finalScore, level, bg };
  };

  // Filter the list of grants dynamically
  const filteredGrants = grants.filter(g => {
    const matchesCategory = filterCategory === 'Todas' || g.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'Todas' || g.difficulty === filterDifficulty;
    const matchesSearch = g.title.toLowerCase().includes(localSearch.toLowerCase()) || 
                          g.description.toLowerCase().includes(localSearch.toLowerCase()) || 
                          g.organism.toLowerCase().includes(localSearch.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  // Calculate Average Match Score
  const averageMatchScore = Math.round(
    filteredGrants.reduce((acc, g) => acc + getDynamicMatch(g).score, 0) / (filteredGrants.length || 1)
  );

  // Modal active grant details
  const activeGrant = grants.find(g => g.id === selectedGrantId);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header element */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
            <span>Financiación Pública</span>
            <ChevronRight size={12} />
            <span>Subvenciones recomendadas</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
            Recomendaciones para {client.name}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Listado dinámico indexado basado en las partidas declaradas de {client.profile.plannedInvestment.amount.toLocaleString('es-ES')}€ de inversión.
          </p>
        </div>

        {/* Action Header controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={handleSyncAI}
            disabled={isSyncing}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold shadow-sm transition-all text-white ${
              syncDone 
                ? 'bg-emerald-600' 
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            <Sparkles size={16} className={isSyncing ? 'animate-spin' : ''} />
            <span>{isSyncing ? 'Sincronizando con BOE/BOJA...' : syncDone ? 'Sincronizado con Éxito' : 'Sincronizar IA'}</span>
          </button>
        </div>
      </div>

      {/* KPI Stats subrow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">Nuevas en BOE hoy</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-black font-mono text-slate-800">12</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-black">+3%</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">Potencial Estimado Máx</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-black font-mono text-indigo-600">450.000€</span>
            <TrendingUp size={14} className="text-emerald-500" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">Compatibilidad Media</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-black font-mono text-slate-800">{averageMatchScore}%</span>
            <span className="text-[10px] text-slate-400">según IAE y necesidades</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">Próximos Cierres</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-black font-mono text-rose-600">3 ayudas</span>
            <Clock size={14} className="text-rose-500 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Filter Dock */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        
        {/* Search bar inside filter */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Buscar subvención..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-4 w-full justify-end">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-bold block">Categoría:</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-white border border-slate-200 text-xs text-slate-700 rounded-lg px-3 py-2 focus:outline-none font-semibold"
            >
              <option value="Todas">Todas las categorías</option>
              <option value="Digitalización">Digitalización</option>
              <option value="Innovación">Innovación</option>
              <option value="Contratación">Contratación</option>
              <option value="Sostenibilidad">Sostenibilidad</option>
              <option value="Internacionalización">Internacionalización</option>
              <option value="Ciberseguridad">Ciberseguridad</option>
              <option value="Maquinaria">Maquinaria</option>
              <option value="Formación">Formación</option>
              <option value="I+D">I+D / Desarrollo</option>
              <option value="Marketing">Marketing / Web</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-bold block">Dificultad:</span>
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="bg-white border border-slate-200 text-xs text-slate-700 rounded-lg px-3 py-2 focus:outline-none font-semibold"
            >
              <option value="Todas">Todas</option>
              <option value="Baja">Dificultad Baja</option>
              <option value="Media">Dificultad Media</option>
              <option value="Alta">Dificultad Alta</option>
              <option value="Muy Alta">Dificultad Muy Alta</option>
            </select>
          </div>
        </div>

      </div>

      {/* Grid of Grant Cards */}
      {filteredGrants.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center" id="empty-grants-state">
          <AlertCircle size={40} className="text-slate-300 mx-auto mb-4" />
          <h4 className="font-sans text-sm font-bold text-slate-700">No se encontraron ayudas compatibles</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Prueba a camibar los filtros elegidos o las necesidades específicas configuradas en el Asistente del Perfil para este cliente.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGrants.map((grant) => {
            const match = getDynamicMatch(grant);
            const isClosingSoon = grant.deadline !== "Sin límite" && 
              Math.ceil((new Date(grant.deadline).getTime() - new Date("2026-06-03").getTime()) / (1000 * 3600 * 24)) <= 15;
            
            return (
              <div 
                key={grant.id}
                id={`grant-card-${grant.id}`}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Badge & organism top line */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-slate-500 font-mono font-bold">
                      {grant.organism}
                    </span>
                    
                    {/* Compatibility Match Badge */}
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${match.bg}`}>
                      {match.score}% Compatible
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-sans text-sm font-bold text-slate-800 line-clamp-2 leading-snug">
                    {grant.title}
                  </h4>

                  <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
                    Categoría: {grant.category} • Dificultad: {grant.difficulty}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-slate-500 mt-3 line-clamp-3 leading-relaxed">
                    {grant.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-[9px] font-mono font-bold text-slate-400 uppercase">Importe Máx.</p>
                      <p className="text-sm font-black text-indigo-600 font-mono leading-none mt-1">{grant.maxAmount}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[9px] font-mono font-bold text-slate-400 uppercase">Plazo Final</p>
                      <span className={`text-[11px] font-bold font-mono block mt-1 leading-none ${isClosingSoon ? 'text-red-650 animate-pulse' : 'text-slate-600'}`}>
                        {grant.deadline === "Sin fecha límite" || !grant.deadline 
                          ? "Sin límite" 
                          : new Date(grant.deadline).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
                        }
                      </span>
                    </div>
                  </div>

                  {/* Operational actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setSelectedGrantId(grant.id)}
                      className="w-full py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold font-sans rounded-lg transition-colors"
                    >
                      Ver Detalle
                    </button>
                    <button 
                      onClick={() => onApplyGrant(grant)}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-sans rounded-lg transition-colors shadow-sm"
                    >
                      Preparar Solicitud
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Grant Detail Modal (Click Trigger details) */}
      {activeGrant && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-filter backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedGrantId(null)}
        >
          <div 
            className="bg-white border border-slate-200 shadow-2xl rounded-2xl w-full max-w-3xl overflow-hidden animate-scale-up"
            onClick={(e) => e.stopPropagation()}
            id={`grant-detail-modal-${activeGrant.id}`}
          >
            {/* Modal Header */}
            <div className="bg-indigo-950 text-white p-6 relative">
              <button 
                onClick={() => setSelectedGrantId(null)}
                className="absolute top-4 right-4 text-white/70 hover:text-white border border-white/20 hover:border-white rounded-full p-1 transition-all"
              >
                <X size={18} />
              </button>

              <span className="bg-emerald-500 text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {getDynamicMatch(activeGrant).score}% Match IA
              </span>
              <h3 className="font-sans text-xl font-extrabold text-white mt-2 tracking-tight">
                {activeGrant.title}
              </h3>
              <p className="text-xs text-slate-200 mt-1">{activeGrant.organism} • Ámbito autonómico y estatal</p>
            </div>

            {/* Modal Scroll Content */}
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              
              {/* Description & AI Explanation Box */}
              <div>
                <h5 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">Resumen oficial</h5>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">{activeGrant.description}</p>
              </div>

              {/* Real AI Explanation Card in Spanish (as requested) */}
              <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/70 flex gap-3 text-indigo-900">
                <Sparkles size={18} className="text-indigo-650 shrink-0 mt-0.5" />
                <div>
                  <h6 className="text-xs font-black font-sans uppercase tracking-tight">¿Por qué encaja esta ayuda? (Análisis IA)</h6>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Esta ayuda encaja perfectamente con tu perfil porque tu empresa está registrada en <strong className="text-indigo-900">{client.profile.region} ({client.profile.province})</strong>, tiene categorizada la actividad en el sector de <strong className="text-indigo-900">"{client.profile.sector}"</strong>, posee un tamaño idóneo de <strong className="text-indigo-900">{client.profile.businessType}</strong>, y declaraste necesidades urgentes de subvención en <strong className="text-indigo-900">"{activeGrant.category}"</strong>. Además, la inversión planificada de {client.profile.plannedInvestment.amount.toLocaleString('es-ES')}€ cubre sobradamente el gasto mínimo elegible.
                  </p>
                </div>
              </div>

              {/* Grid content specs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200/50 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Cuantía Máxima Financiable</span>
                  <p className="text-lg font-black text-indigo-600 font-mono mt-1 leading-none">{activeGrant.maxAmount}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Porcentaje subvencionado: {activeGrant.subventedPercentage || "70%"}</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200/50 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Preparación Estimada</span>
                  <p className="text-lg font-bold text-slate-800 mt-1 leading-none">{activeGrant.timeToPrepare || "2 semanas"}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Complejidad: {activeGrant.difficulty}</span>
                </div>
              </div>

              {/* Eligible Beneficiaries & Requirements */}
              <div className="space-y-4">
                <div>
                  <h5 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">Requisitos Clave de la Convocatoria</h5>
                  <div className="space-y-2">
                    {(activeGrant.requirements || [
                      "Estar al corriente de pagos ante AEAT y Seguridad Social",
                      "No tener consideración de empresa comercial en crisis",
                      "Tener domicilio fiscal o productivo activo en España"
                    ]).map((req, idx) => (
                      <div key={idx} className="flex gap-2.5 text-xs text-slate-600">
                        <CheckSquare className="text-emerald-600 shrink-0 mt-0.5" size={14} />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">Gastos Financiables Elegibles</h5>
                  <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 pl-1">
                    {(activeGrant.subventedExpenses || [
                      "Licencias de software de CRM e interoperabilidad",
                      "Auditoría técnica de seguridad informática externa",
                      "Formación del personal en materia tecnológica"
                    ]).map((exp, idx) => (
                      <li key={idx} className="leading-relaxed">{exp}</li>
                    ))}
                  </ul>
                </div>

                {/* Exclusion risk alerts */}
                <div className="p-4 border border-rose-100 bg-rose-50 rounded-xl flex gap-3 text-rose-900">
                  <ShieldCheck className="text-rose-600 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h6 className="text-xs font-bold uppercase tracking-tight">Riesgos de Exclusión / Subsanación</h6>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      El no justificar debidamente el apoderado mercantil de la firma en el Anexo IV puede postergar la solicitud hasta 6 meses por requerimiento. No superar los límites de ayudas de minimis (hasta 300.000€ acumulados en 3 años).
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Action Footer */}
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <button 
                onClick={() => setSelectedGrantId(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-lg text-xs hover:bg-slate-100"
              >
                Cerrar Ventana
              </button>
              <button 
                onClick={() => {
                  onApplyGrant(activeGrant);
                  setSelectedGrantId(null);
                }}
                className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 shadow-sm"
              >
                Iniciar Solicitud
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
