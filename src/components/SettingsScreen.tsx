import { 
  Settings, 
  ChevronRight, 
  UserCheck, 
  ShieldCheck, 
  Database, 
  Key, 
  Sliders, 
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { Role } from '../types';

interface SettingsScreenProps {
  role: Role;
  setRole: (role: Role) => void;
  appMode: 'empresa' | 'asesoria';
  setAppMode: (mode: 'empresa' | 'asesoria') => void;
}

export default function SettingsScreen({
  role,
  setRole,
  appMode,
  setAppMode
}: SettingsScreenProps) {

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header section */}
      <div>
        <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
          <span>Configuración general</span>
          <ChevronRight size={12} />
          <span>Panel de administración</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
          Configuración del SaaS
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Configura y simula permisos de roles, llaves de API, conexiones a bases de datos y la arquitectura lista para Supabase.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Core settings form (col-span-8) */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-8 shadow-sm space-y-8">
          
          {/* User Roles & Permissions Selector (Real Simulation) */}
          <div className="space-y-4">
            <div className="flex gap-2 text-indigo-900 border-b border-slate-100 pb-3">
              <UserCheck size={18} className="shrink-0 mt-0.5" />
              <h3 className="font-sans text-sm font-black uppercase tracking-tight">Simulación de Permisos (RBAC)</h3>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Cada perfil tiene acceso condicionado según su asignación técnica comercial:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-35">
              {[
                { r: 'Owner', desc: 'Control absoluto financiero y borrado de expedientes' },
                { r: 'Admin', desc: 'Gestión total de carteras y visualización completa' },
                { r: 'Consultor', desc: 'Redacción con IA de borradores y subida de PDF' },
                { r: 'Usuario', desc: 'Relleno de perfil de su propia pyme asignada' },
                { r: 'Viewer', desc: 'Solo lectura. No puede iniciar solicitudes ni guardar' }
              ].map((item) => {
                const isSelected = role === item.r;
                return (
                  <button
                    key={item.r}
                    onClick={() => setRole(item.r as Role)}
                    className={`p-4 rounded-xl text-left border flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold shadow-sm animate-fade-in'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs font-black">{item.r}</span>
                    <span className="text-[10px] text-slate-400 mt-1">{item.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interface presets toggle keys */}
          <div className="space-y-4">
            <div className="flex gap-2 text-indigo-900 border-b border-slate-100 pb-3">
              <Sliders size={18} className="shrink-0 mt-0.5" />
              <h3 className="font-sans text-sm font-black uppercase tracking-tight">Preferencias del Entorno</h3>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Autenticación Multifactor</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Añade pin de seguridad antes de firmar memorias.</span>
              </div>
              <input type="checkbox" defaultChecked={true} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 rounded border-slate-200" />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Notificaciones al Correo (BOE Alerts)</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Envía un email al consultor cada vez que se detecte un Match &gt; 90%.</span>
              </div>
              <input type="checkbox" defaultChecked={true} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 rounded border-slate-200" />
            </div>
          </div>

        </section>

        {/* Supabase / Cloud infrastructure logs (col-span-4) */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Supabase check card */}
          <div className="bg-indigo-950 text-white rounded-xl p-6 shadow-sm space-y-4">
            <Database size={24} className="text-emerald-400" />
            <div>
              <h4 className="font-sans text-xs uppercase tracking-tight font-black">Esquema Supabase DB</h4>
              <p className="text-[11px] text-slate-200 leading-relaxed mt-2">
                La base de datos relacional PostgreSQL está estructurada en Supabase con políticas RLS de seguridad activa. El schema central de tablas ya contempla:
              </p>
            </div>

            <div className="space-y-1.5 text-[10px] bg-slate-900/30 p-3.5 rounded-lg font-mono">
              <p className="text-emerald-400">• users (id, email, role)</p>
              <p className="text-emerald-400">• companies (id, profile_json)</p>
              <p className="text-emerald-400">• grants (id, title, criteria_json)</p>
              <p className="text-emerald-400">• applications (id, status, notes)</p>
              <p className="text-emerald-400">• documents (id, file_url, type)</p>
            </div>

            <span className="text-[9px] font-mono text-slate-300 block pt-1 uppercase">Listo para conexión SQL en producción</span>
          </div>

          {/* API credentials check card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <Key size={20} className="text-indigo-600" />
            <h4 className="font-sans text-xs uppercase tracking-tight font-extrabold">Llaves de Credenciales</h4>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">GEMINI_API_KEY</span>
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 text-[10px] border border-emerald-200/50 rounded font-black">Activo (Módulo Server)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">SUPABASE_URL</span>
                <span className="text-slate-400">Pendiente de enlace</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 leading-normal border-t border-slate-100 pt-3">
              Las llaves de API son introducidas directamente en la consola de Workspace y protegidas en el backend contra fugas de navegador (browser leak protection).
            </p>
          </div>

        </aside>

      </div>
    </div>
  );
}
