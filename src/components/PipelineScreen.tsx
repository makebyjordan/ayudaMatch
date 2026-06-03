import { useState } from 'react';
import { 
  DollarSign, 
  User, 
  Calendar, 
  CheckSquare, 
  FileCheck2, 
  Sparkles, 
  Eye, 
  MessageSquare, 
  PlusCircle, 
  X,
  ClipboardList,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { Application, ApplicationState, ClientCompany, Grant } from '../types';

interface PipelineScreenProps {
  applications: Application[];
  clients: ClientCompany[];
  grants: Grant[];
  appMode: 'empresa' | 'asesoria';
  activeClientId: string;
  onUpdateApplicationStatus: (appId: string, newStatus: ApplicationState) => void;
  onUpdateApplicationNotes: (appId: string, notes: string) => void;
  onAddApplication: (clientId: string, grantId: string) => void;
}

export default function PipelineScreen({
  applications,
  clients,
  grants,
  appMode,
  activeClientId,
  onUpdateApplicationStatus,
  onUpdateApplicationNotes,
  onAddApplication
}: PipelineScreenProps) {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [draftGenerating, setDraftGenerating] = useState(false);
  const [showNewAppModal, setShowNewAppModal] = useState(false);
  const [newAppClientId, setNewAppClientId] = useState(activeClientId);
  const [newAppGrantId, setNewAppGrantId] = useState(grants[0]?.id || "");

  // Define the list of 10 stages requested by the user
  const COLUMNS: ApplicationState[] = [
    'Detectada',
    'En análisis',
    'Documentación pendiente',
    'Borrador preparado',
    'En revisión',
    'Presentada',
    'Requerimiento',
    'Aprobada',
    'Denegada',
    'Cobrada'
  ];

  // Colors for each pipeline column status header
  const COLUMN_COLORS: Record<ApplicationState, string> = {
    'Detectada': 'border-t-blue-400 bg-slate-50 text-slate-800',
    'En análisis': 'border-t-yellow-400 bg-yellow-50/30 text-yellow-800',
    'Documentación pendiente': 'border-t-amber-500 bg-amber-50 text-amber-800',
    'Borrador preparado': 'border-t-purple-600 bg-purple-50 text-purple-800',
    'En revisión': 'border-t-indigo-600 bg-indigo-50/30 text-indigo-800',
    'Presentada': 'border-t-cyan-500 bg-cyan-50/50 text-cyan-800',
    'Requerimiento': 'border-t-rose-600 bg-rose-50 text-rose-800 animate-pulse',
    'Aprobada': 'border-t-emerald-600 bg-emerald-50 text-emerald-800',
    'Denegada': 'border-t-slate-400 bg-slate-100 text-slate-500',
    'Cobrada': 'border-t-green-600 bg-green-50 text-green-800'
  };

  // Filter application list depending on activeMode (single company vs advisor showing context)
  const currentCompanyApplications = applications.filter((app) => {
    if (appMode === 'empresa') {
      return app.companyId === 'sub-1'; // default main company
    } else {
      // In advisor mode, either show selected client or all
      return app.companyId === activeClientId;
    }
  });

  const getAppsInStage = (stage: ApplicationState) => {
    return currentCompanyApplications.filter((app) => app.status === stage);
  };

  const handleCreateApplication = () => {
    onAddApplication(newAppClientId, newAppGrantId);
    setShowNewAppModal(false);
  };

  // Inspector element reference
  const inspectedApp = applications.find(a => a.id === selectedAppId);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
            Pipeline de Financiamiento
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            CRM de control para {appMode === 'asesoria' ? 'las solicitudes del cliente seleccionado' : 'tus solicitudes corporativas en curso'}.
          </p>
        </div>
        <button 
          onClick={() => setShowNewAppModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm font-sans transition-all"
        >
          <PlusCircle size={16} />
          <span>Nueva Solicitud</span>
        </button>
      </div>

      {/* Kanban Board Container (HorizontallyScrollable table grid) */}
      <div className="flex gap-4 overflow-x-auto pb-6 pt-2 scrollbar-thin snap-x">
        {COLUMNS.map((col) => {
          const apps = getAppsInStage(col);
          const headerStyles = COLUMN_COLORS[col];
          return (
            <div 
              key={col} 
              className="flex-shrink-0 w-80 bg-slate-50/50 border border-slate-200 rounded-2xl flex flex-col max-h-[75vh]"
            >
              {/* Stage Header */}
              <div className={`p-4 border-t-4 border-b border-slate-200/50 rounded-t-2xl font-sans flex items-center justify-between ${headerStyles}`}>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider">{col}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 font-mono">
                    {apps.length} Solicitud{apps.length !== 1 ? 'es' : ''}
                  </p>
                </div>
                <span className="bg-white border text-[10px] font-black font-mono w-6 h-6 rounded-full flex items-center justify-center border-slate-200 p-1">
                  {apps.length}
                </span>
              </div>

              {/* Stack items */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
                {apps.length === 0 ? (
                  <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 text-[10px] tracking-tight leading-normal">
                    Arrastra o inicia una solicitud aquí
                  </div>
                ) : (
                  apps.map((app) => (
                    <div 
                      key={app.id}
                      onClick={() => setSelectedAppId(app.id)}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all border-l-4 border-l-indigo-600 group"
                    >
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="text-[9px] font-bold text-slate-400 font-mono tracking-tight uppercase block">
                          {app.companyName}
                        </span>
                        <div className="flex gap-1.5 shrink-0">
                          {app.draftsCount > 0 && (
                            <span title="Draft IA listo" className="text-purple-600 bg-purple-50 p-0.5 rounded border border-purple-100">
                              <Sparkles size={11} />
                            </span>
                          )}
                          <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50/50 px-1.5 py-0.5 rounded leading-none border border-indigo-100/30">
                            {app.matchScore}%
                          </span>
                        </div>
                      </div>

                      <h5 className="font-sans text-xs font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-all">
                        {app.grantTitle}
                      </h5>

                      {/* KPI inline details of card */}
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-[8px] font-mono text-slate-400 uppercase tracking-tight font-bold">Importe Estimado</p>
                          <p className="text-xs font-bold text-indigo-600 font-mono leading-none mt-1">
                            {app.estimatedAmount.toLocaleString('es-ES')}€
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] font-mono text-slate-400 uppercase tracking-tight font-bold">Fecha Límite</p>
                          <p className="text-xs font-bold text-red-600 font-mono leading-none mt-1">
                            {new Date(app.deadline).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                          </p>
                        </div>
                      </div>

                      {/* Checklist requirements visualizer and progress */}
                      <div className="mt-3">
                        <div className="flex justify-between text-[9px] text-slate-400 mb-1">
                          <span>Completitud expediente</span>
                          <span className="font-bold">{app.progressPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1 rounded-full">
                          <div 
                            className="bg-emerald-500 h-1 rounded-full transition-all" 
                            style={{ width: `${app.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* FLYOUT DETALLES INSPECTOR */}
      {inspectedApp && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-end"
          onClick={() => setSelectedAppId(null)}
        >
          <div 
            className="w-full max-w-xl bg-white h-screen shadow-2xl overflow-y-auto transform transition-transform p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
            id={`application-inspector-${inspectedApp.id}`}
          >
            <div>
              {/* Inspector Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-5 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-indigo-50 text-indigo-750 border border-indigo-100/55 px-2.5 py-0.5 rounded-full uppercase">
                      ID: {inspectedApp.id}
                    </span>
                    <span className="text-slate-400 text-xs font-bold font-mono uppercase">{inspectedApp.companyName}</span>
                  </div>
                  <h3 className="font-sans text-lg font-bold text-slate-800 mt-2">
                    {inspectedApp.grantTitle}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Convocatoria de {inspectedApp.organism}</p>
                </div>
                <button 
                  onClick={() => setSelectedAppId(null)}
                  className="p-1 border border-slate-200 rounded-full text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Core Information fields */}
              <div className="space-y-6">
                {/* Status Dropdown selector */}
                <div>
                  <label htmlFor="inspector-status-select" className="block text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest mb-2">Estado Físico en Pipeline</label>
                  <select
                    id="inspector-status-select"
                    value={inspectedApp.status}
                    onChange={(e) => {
                      onUpdateApplicationStatus(inspectedApp.id, e.target.value as ApplicationState);
                    }}
                    className="w-full border border-slate-200 bg-white rounded-lg p-3 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    {COLUMNS.map(col => <option key={col} value={col}>{col}</option>)}
                  </select>
                </div>

                {/* Amount / Consultant summary row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl">
                    <span className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Dotación Estimada</span>
                    <p className="text-base font-black text-indigo-600 font-mono mt-1">{inspectedApp.estimatedAmount.toLocaleString('es-ES')} €</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl">
                    <span className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Consultor Responsable</span>
                    <p className="text-xs font-bold text-slate-800 mt-2 flex items-center gap-1">
                      <User size={13} className="text-slate-400" />
                      <span>{inspectedApp.assignedConsultant}</span>
                    </p>
                  </div>
                </div>

                {/* Progress parameters and required docs checklists */}
                <div className="p-4 border border-slate-100 rounded-xl space-y-3.5">
                  <div className="flex gap-2 text-indigo-800">
                    <ClipboardList size={16} className="shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold tracking-tight uppercase">Documentación Requerida Restante</h5>
                      <p className="text-[10px] text-slate-500 mt-1">Deberás adjuntar y revisar los documentos para continuar.</p>
                    </div>
                  </div>

                  <div className="space-y-2 mt-4">
                    {inspectedApp.pendingDocuments.length === 0 ? (
                      <div className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                        <FileCheck2 size={14} />
                        <span>Expediente completo. ¡Listo para presentar!</span>
                      </div>
                    ) : (
                      inspectedApp.pendingDocuments.map((pd, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                          <input type="checkbox" className="h-3.5 w-3.5 text-indigo-600 focus:ring-indigo-500 rounded border-slate-200" defaultChecked={false} />
                          <span>{pd}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Editable corporate notes diary */}
                <div>
                  <div className="flex items-center gap-1.5 mb-2 text-slate-500 font-bold">
                    <MessageSquare size={14} />
                    <label htmlFor="inspector-notes-textarea" className="text-[10px] font-mono uppercase tracking-widest block mt-0.5">Notas del Expediente</label>
                  </div>
                  <textarea
                    id="inspector-notes-textarea"
                    value={inspectedApp.notes}
                    onChange={(e) => onUpdateApplicationNotes(inspectedApp.id, e.target.value)}
                    rows={4}
                    className="w-full border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-900 resize-none font-sans"
                    placeholder="Escribe notas operativas aquí para dar instrucciones al equipo..."
                  />
                </div>

                {/* Historical audit log feed */}
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest mb-3">Historial de Actividades</h4>
                  <div className="space-y-3 pl-3 border-l-2 border-slate-100">
                    {inspectedApp.activityLogs.map((log, index) => (
                      <div key={index} className="text-[11px] leading-relaxed">
                        <span className="font-mono text-slate-400 mr-2">{log.date}</span>
                        <strong className="text-slate-700">{log.user}:</strong> <span className="text-slate-500">{log.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Actions down footer */}
            <div className="border-t border-slate-100 pt-5 mt-6 flex justify-between gap-3 bg-white">
              {/* Trigger Requerimiento */}
              <button 
                onClick={() => {
                  onUpdateApplicationStatus(inspectedApp.id, 'Requerimiento');
                  setSelectedAppId(null);
                }}
                className="px-4 py-2 border border-rose-200 hover:bg-rose-50 text-rose-700 rounded-lg text-xs font-bold"
              >
                Añadir Requerimiento
              </button>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    onUpdateApplicationStatus(inspectedApp.id, 'Presentada');
                    // Add standard submitted log
                    inspectedApp.activityLogs.unshift({ date: "Hoy", text: "Expediente de subvención marcado oficialmente como presentado", user: "Usuario" });
                    setSelectedAppId(null);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold font-sans shadow-sm"
                >
                  Marcar como Presentada
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NEW APPLICATION MODAL SCREEN */}
      {showNewAppModal && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowNewAppModal(false)}
        >
          <div 
            className="bg-white border border-slate-200 shadow-2xl rounded-2xl w-full max-w-md overflow-hidden animate-scale-up"
            onClick={(e) => e.stopPropagation()}
            id="new-application-modal"
          >
            <div className="bg-indigo-950 text-white p-5 flex justify-between items-center">
              <h3 className="font-sans text-sm font-bold">Iniciar Nueva Solicitud</h3>
              <button onClick={() => setShowNewAppModal(false)} className="text-white/60 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Select Client Company */}
              <div>
                <label htmlFor="new-app-client" className="block text-xs font-bold text-slate-500 uppercase mb-2">Empresa Cliente</label>
                <select
                  id="new-app-client"
                  value={newAppClientId}
                  onChange={(e) => setNewAppClientId(e.target.value)}
                  className="w-full border border-slate-200 bg-white rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none"
                  disabled={appMode === 'empresa'}
                >
                  {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              {/* Select Grant Opportunity */}
              <div>
                <label htmlFor="new-app-grant" className="block text-xs font-bold text-slate-500 uppercase mb-2">Convocatoria del BOE</label>
                <select
                  id="new-app-grant"
                  value={newAppGrantId}
                  onChange={(e) => setNewAppGrantId(e.target.value)}
                  className="w-full border border-slate-200 bg-white rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none"
                >
                  {grants.map(g => <option key={g.id} value={g.id}>{g.title} ({g.organism})</option>)}
                </select>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2.5">
              <button 
                onClick={() => setShowNewAppModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold"
              >
                Cancelar
              </button>
              <button 
                onClick={handleCreateApplication}
                className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
              >
                Crear en Pipeline
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
