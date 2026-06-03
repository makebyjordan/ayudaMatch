import { useState } from 'react';
import { 
  CalendarDays, 
  MapPin, 
  Clock, 
  User, 
  Filter, 
  ChevronRight,
  AlertTriangle,
  Info,
  Layers,
  ChevronLeft
} from 'lucide-react';
import { CalendarEvent, ClientCompany } from '../types';

interface CalendarScreenProps {
  events: CalendarEvent[];
  client: ClientCompany;
}

export default function CalendarScreen({ events, client }: CalendarScreenProps) {
  const [selectedType, setSelectedType] = useState<string>('Todos');

  // Filter relevant elements
  const clientEvents = events.filter(e => !e.companyName || e.companyName === client.name);
  
  const filteredEvents = clientEvents.filter(e => {
    return selectedType === 'Todos' || e.type === selectedType;
  });

  const getPriorityColor = (prio: CalendarEvent['priority']) => {
    switch (prio) {
      case 'Alta':
        return 'bg-rose-550 border-rose-500 text-rose-800 bg-rose-50';
      case 'Media':
        return 'bg-amber-100 border-amber-300 text-amber-800 bg-amber-50';
      default:
        return 'bg-slate-100 border-slate-200 text-slate-700';
    }
  };

  // Static June 2026 calendar days structure (Starting Monday)
  // June 1st, 2026 is a Monday!
  const juneDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const blankDays = []; // no padding needed as Monday is June 1st

  const getDayEvents = (day: number) => {
    const checkDate = `2026-06-${day.toString().padStart(2, '0')}`;
    return clientEvents.filter(e => e.date === checkDate);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header wrapper */}
      <div>
        <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
          <span>Organización y Plazos</span>
          <ChevronRight size={12} />
          <span>Agenda Tributaria</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
          Calendario de Vencimientos
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Seguimiento estricto de plazos de solicitud reales de BOE y requerimientos administrativos para {client.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Monthly Grid Board (col-span-8) */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <h3 className="font-sans text-base font-bold text-slate-800">
              Junio 2026
            </h3>
            <div className="flex gap-2">
              <button title="Mes anterior" className="p-1 border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 focus:outline-none">
                <ChevronLeft size={16} />
              </button>
              <button title="Mes siguiente" className="p-1 border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 focus:outline-none">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Days of the week header */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
            <span>Lun</span>
            <span>Mar</span>
            <span>Mié</span>
            <span>Jue</span>
            <span>Vie</span>
            <span>Sáb</span>
            <span>Dom</span>
          </div>

          {/* June 2026 grid layout */}
          <div className="grid grid-cols-7 gap-2.5">
            {juneDays.map((day) => {
              const dayEvents = getDayEvents(day);
              const hasEvents = dayEvents.length > 0;
              return (
                <div 
                  key={day}
                  className={`min-h-[85px] border border-slate-200/60 rounded-xl p-2 flex flex-col justify-between transition-colors ${
                    hasEvents ? 'bg-amber-50/10 border-blue-900/30' : 'bg-transparent'
                  }`}
                >
                  <span className={`text-xs font-black font-mono ${hasEvents ? 'text-blue-950 font-bold' : 'text-slate-400'}`}>
                    {day}
                  </span>
                  
                  {/* Small event badges */}
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <span 
                        key={ev.id}
                        title={ev.title}
                        className={`block text-[8px] font-bold px-1 py-0.5 rounded truncate leading-none uppercase tracking-tighter ${
                          ev.priority === 'Alta' ? 'bg-rose-100 text-rose-800' : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {ev.title}
                      </span>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="block text-[8px] text-slate-400 font-bold text-right leading-none">
                        +{dayEvents.length - 2} más
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* List of Scheduled Events (col-span-4) */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Quick agenda filters list */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">Filtrar Agenda</h4>
            
            <div className="flex flex-wrap gap-2">
              {['Todos', 'Límite Ayuda', 'Vencimiento Documento', 'Requerimiento', 'Recordatorio', 'Resolución'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                    selectedType === type
                      ? 'bg-indigo-600 text-white border-indigo-700 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* List of events cards detailed */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">Eventos Destacados</h4>

            {filteredEvents.length === 0 ? (
              <p className="text-slate-400 text-xs py-10 text-center">No hay plazos agendados para este criterio.</p>
            ) : (
              filteredEvents.map((evt) => (
                <div 
                  key={evt.id}
                  className={`border p-4 rounded-xl space-y-2 flex flex-col justify-between ${getPriorityColor(evt.priority)}`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold bg-white/60 border border-slate-200 px-2 py-0.5 rounded leading-none uppercase font-mono tracking-wider">
                      {evt.type}
                    </span>
                    {evt.priority === 'Alta' && <AlertTriangle size={14} className="text-rose-600 shrink-0" />}
                  </div>

                  <h5 className="font-sans text-xs font-extrabold text-slate-800">
                    {evt.title}
                  </h5>

                  <p className="text-[11px] text-slate-500 leading-normal">
                    {evt.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-200/50">
                    <CalendarDays size={12} />
                    <span>Límite: {new Date(evt.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>
              ))
            )}
          </div>

        </aside>

      </div>
    </div>
  );
}
