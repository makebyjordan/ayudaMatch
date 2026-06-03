import { useState } from 'react';
import { 
  BellRing, 
  Check, 
  Trash2, 
  AlertTriangle, 
  HelpCircle, 
  Info,
  ChevronRight
} from 'lucide-react';
import { AlertItem, ClientCompany } from '../types';

interface AlertsScreenProps {
  alerts: AlertItem[];
  client: ClientCompany;
  onMarkRead: (alertId: string) => void;
  onClearAll: () => void;
}

export default function AlertsScreen({ alerts, client, onMarkRead, onClearAll }: AlertsScreenProps) {
  const [filterPriority, setFilterPriority] = useState<string>('Todas');

  // Filter client relevant alerts
  const clientAlerts = alerts.filter(a => !a.companyName || a.companyName === client.name);

  // Filter prioritized
  const filteredAlerts = clientAlerts.filter(a => {
    return filterPriority === 'Todas' || a.priority === filterPriority;
  });

  const getPriorityColor = (prio: AlertItem['priority']) => {
    switch (prio) {
      case 'Crítica':
        return 'bg-rose-50 border-rose-300 text-rose-800';
      case 'Alta':
        return 'bg-amber-50 border-amber-300 text-amber-800';
      case 'Media':
        return 'bg-blue-50 border-blue-200 text-blue-900';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header element */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
            <span>Soporte del sistema</span>
            <ChevronRight size={12} />
            <span>Alertas y Recomendaciones</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
            Notificaciones Activas
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Registro cronológico auditado de alertas y coincidencias detectadas por el crawler para de {client.name}.
          </p>
        </div>

        {/* Action triggers */}
        <button
          onClick={onClearAll}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-200 flex items-center gap-1.5"
        >
          <Trash2 size={13} />
          <span>Limpiar Leídas</span>
        </button>
      </div>

      {/* Filter widgets */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-wrap gap-3 items-center justify-between shadow-xs">
        <span className="text-xs text-slate-500 font-bold block">Refinar por severidad:</span>
        <div className="flex gap-2">
          {['Todas', 'Crítica', 'Alta', 'Media', 'Baja'].map((prio) => {
            const count = prio === 'Todas' ? clientAlerts.length : clientAlerts.filter(a => a.priority === prio).length;
            return (
              <button
                key={prio}
                onClick={() => setFilterPriority(prio)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  filterPriority === prio
                    ? 'bg-indigo-600 text-white border-indigo-700 font-bold'
                    : 'bg-white text-slate-600 border-slate-250 hover:bg-slate-50'
                }`}
              >
                {prio} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* List content */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="p-16 text-center text-slate-400">
            <BellRing size={40} className="mx-auto text-slate-200 mb-4 animate-bounce-subtle" />
            <p className="text-xs font-bold font-sans">No hay alertas activas en tu bandeja</p>
            <p className="text-[10px] text-slate-400 mt-1">¡Buen trabajo! Tu expediente de subvenciones está al corriente de pago.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div 
              key={alert.id}
              className={`border rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-xs transition-shadow ${getPriorityColor(alert.priority)} ${alert.read ? 'opacity-65' : ''}`}
            >
              <div className="flex gap-4">
                <div className="shrink-0 mt-0.5">
                  {alert.priority === 'Crítica' || alert.priority === 'Alta' ? (
                    <AlertTriangle className="text-rose-600" size={18} />
                  ) : alert.priority === 'Media' ? (
                    <Info className="text-blue-900" size={18} />
                  ) : (
                    <HelpCircle className="text-slate-500" size={18} />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[9px] font-bold font-mono uppercase bg-white/70 border px-1.5 py-0.5 rounded tracking-wider">
                      {alert.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(alert.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <h4 className="font-sans text-xs font-extrabold text-slate-800 mt-2">
                    {alert.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    {alert.description}
                  </p>
                </div>
              </div>

              {!alert.read && (
                <button
                  onClick={() => onMarkRead(alert.id)}
                  title="Marcar como leída"
                  className="px-3.5 py-2 hover:bg-white text-slate-700 bg-white/40 border border-slate-200 rounded-lg text-xs font-extrabold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Check size={14} />
                  <span>Marcar Leída</span>
                </button>
              )}
            </div>
          ))
        )}
      </div>

    </div>
  );
}
