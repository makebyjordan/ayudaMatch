import { useState, useEffect } from 'react';
import { 
  Building2, 
  Euro, 
  Compass, 
  ToggleLeft, 
  Hammer, 
  FileCheck,
  Save,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { CompanyProfile, ClientCompany } from '../types';

interface ProfileWizardProps {
  client: ClientCompany;
  onUpdateClientProfile: (clientId: string, updatedProfile: CompanyProfile) => void;
}

export default function ProfileWizard({ client, onUpdateClientProfile }: ProfileWizardProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [profileState, setProfileState] = useState<CompanyProfile>({ ...client.profile });
  const [savingStatus, setSavingStatus] = useState<'idle' | 'saving' | 'saved'>('saved');

  // Sync state if selected client changes
  useEffect(() => {
    setProfileState({ ...client.profile });
    setActiveStep(1);
  }, [client]);

  // Simulate auto-save when any value in profileState changes
  const updateField = (field: keyof CompanyProfile, value: any) => {
    setSavingStatus('saving');
    
    // Calculate new completionPercentage based on fields filled
    let percent = 15; // base
    if (profileState.cif) percent += 15;
    if (profileState.employeesCount > 0) percent += 15;
    if (profileState.annualRevenue > 0) percent += 15;
    if (profileState.cnae) percent += 15;
    if (profileState.needs.length > 0) percent += 15;
    if (profileState.plannedInvestment.amount > 0) percent += 10;
    
    const cappedPercent = Math.min(100, percent);

    const updated = {
      ...profileState,
      [field]: value,
      completionPercentage: cappedPercent
    };
    
    setProfileState(updated);
    
    // Commit the change to the parent state immediately to simulate auto-save persistence
    onUpdateClientProfile(client.id, updated);

    setTimeout(() => {
      setSavingStatus('saved');
    }, 1200);
  };

  // Helper dedicated to nested investment state
  const updateInvestmentField = (field: keyof CompanyProfile['plannedInvestment'], value: any) => {
    setSavingStatus('saving');
    
    const updatedInvestment = {
      ...profileState.plannedInvestment,
      [field]: value
    };
    
    let percent = profileState.completionPercentage;
    if (field === 'amount' && Number(value) > 0 && profileState.plannedInvestment.amount === 0) {
      percent = Math.min(100, percent + 10);
    }

    const updated = {
      ...profileState,
      plannedInvestment: updatedInvestment,
      completionPercentage: percent
    };

    setProfileState(updated);
    onUpdateClientProfile(client.id, updated);

    setTimeout(() => {
      setSavingStatus('saved');
    }, 1200);
  };

  // Quick list of needs selectable
  const avNeeds = [
    "Digitalización",
    "Innovación",
    "Contratación",
    "Sostenibilidad",
    "Internacionalización",
    "Formación",
    "Ciberseguridad",
    "Maquinaria",
    "I+D",
    "Marketing"
  ];

  const handleToggleNeed = (need: string) => {
    let currentNeeds = [...profileState.needs];
    if (currentNeeds.includes(need)) {
      currentNeeds = currentNeeds.filter(n => n !== need);
    } else {
      currentNeeds.push(need);
    }
    updateField('needs', currentNeeds);
  };

  // Determine SME classification based on employees vs revenue
  const getCalculatedSmeType = (emp: number, rev: number) => {
    if (emp === 0) return profileState.businessType;
    if (emp <= 2 && rev < 150000) return 'Autónomo';
    if (emp <= 10 && rev <= 2000000) return 'Microempresa';
    if (emp <= 250 && rev <= 50000000) return 'PYME';
    return 'Gran Empresa';
  };

  const handleEmployeesCountChange = (val: number) => {
    const calcType = getCalculatedSmeType(val, profileState.annualRevenue);
    setSavingStatus('saving');
    const updated = {
      ...profileState,
      employeesCount: val,
      businessType: calcType,
      completionPercentage: Math.min(100, profileState.completionPercentage + (profileState.employeesCount === 0 ? 15 : 0))
    };
    setProfileState(updated);
    onUpdateClientProfile(client.id, updated);
    setTimeout(() => {
      setSavingStatus('saved');
    }, 1200);
  };

  const handleRevenueChange = (val: number) => {
    const calcType = getCalculatedSmeType(profileState.employeesCount, val);
    setSavingStatus('saving');
    const updated = {
      ...profileState,
      annualRevenue: val,
      businessType: calcType,
      completionPercentage: Math.min(100, profileState.completionPercentage + (profileState.annualRevenue === 0 ? 15 : 0))
    };
    setProfileState(updated);
    onUpdateClientProfile(client.id, updated);
    setTimeout(() => {
      setSavingStatus('saved');
    }, 1200);
  };

  // Steps descriptors
  const steps = [
    { id: 1, title: 'Datos básicos', icon: Building2 },
    { id: 2, title: 'Dimensiones', icon: Euro },
    { id: 3, title: 'Trazabilidad', icon: Compass },
    { id: 4, title: 'Necesidades', icon: ToggleLeft },
    { id: 5, title: 'Inversión', icon: Hammer },
    { id: 6, title: 'Documentación', icon: FileCheck }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
            Asistente del Perfil Empresarial
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Define los datos de idoneidad corporativa para recibir una valoración de compatibilidad real con los diarios BOE/BOJA.
          </p>
        </div>
        
        {/* Saving indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 bg-slate-50 rounded-xl text-xs">
          <span className={`w-2.5 h-2.5 rounded-full ${
            savingStatus === 'saving' 
              ? 'bg-amber-500 animate-pulse' 
              : 'bg-emerald-500'
          }`} />
          <span className="font-medium text-slate-600">
            {savingStatus === 'saving' ? 'Guardando cambios automáticamente...' : 'Datos guardados'}
          </span>
        </div>
      </div>

      {/* Progress Stepper Bar widget */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Progreso de Completado</p>
            <div className="flex items-center gap-3.5 mt-2">
              <div className="flex-1 bg-slate-100 h-2.5 rounded-full">
                <div 
                  className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500" 
                  style={{ width: `${profileState.completionPercentage}%` }}
                />
              </div>
              <span className="text-sm font-black text-indigo-600 font-mono whitespace-nowrap">
                {profileState.completionPercentage}%
              </span>
            </div>
          </div>
        </div>

        {/* Timeline dots of steps */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mt-6 border-t border-slate-100 pt-5">
          {steps.map((st) => {
            const Icon = st.icon;
            const isCompleted = profileState.completionPercentage >= (st.id * 16);
            return (
              <button
                key={st.id}
                onClick={() => setActiveStep(st.id)}
                className={`flex items-center gap-2.5 p-3 rounded-lg border text-left cursor-pointer transition-all ${
                  activeStep === st.id 
                    ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-sm font-bold'
                    : isCompleted
                      ? 'border-emerald-200 bg-emerald-50/50 text-emerald-800'
                      : 'border-slate-200 bg-transparent text-slate-500 hover:bg-slate-50'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  activeStep === st.id
                    ? 'bg-indigo-600 text-white'
                    : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                }`}>
                  <Icon size={16} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] font-mono uppercase tracking-tight text-slate-400 leading-none">Paso 0{st.id}</p>
                  <p className="text-xs font-sans truncate font-bold mt-1 leading-none">{st.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main core wizard columns layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Active step form area (Col-span-8) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
          
          {/* STEP 1: DATOS BÁSICOS */}
          {activeStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-indigo-900 border-b border-slate-100 pb-3">
                Paso 1: Identificación y Datos Básicos
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="company-name" className="block text-xs font-bold text-slate-500 uppercase mb-2">Nombre Comercial Técnico</label>
                  <input
                    id="company-name"
                    type="text"
                    value={profileState.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <label htmlFor="company-cif" className="block text-xs font-bold text-slate-500 uppercase mb-2">C.I.F. Corporativo</label>
                  <input
                    id="company-cif"
                    type="text"
                    value={profileState.cif}
                    onChange={(e) => updateField('cif', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900 font-mono"
                    placeholder="B-99999999"
                  />
                </div>
                <div>
                  <label htmlFor="company-legal" className="block text-xs font-bold text-slate-500 uppercase mb-2">Forma Jurídica</label>
                  <select
                    id="company-legal"
                    value={profileState.legalForm}
                    onChange={(e) => updateField('legalForm', e.target.value)}
                    className="w-full border border-slate-200 bg-white rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  >
                    <option value="S.L.">Sociedad Limitada (S.L.)</option>
                    <option value="S.A.">Sociedad Anónima (S.A.)</option>
                    <option value="Autónomo">Autónomo / Empresa Individual</option>
                    <option value="S.Coop">Sociedad Cooperativa</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="company-year" className="block text-xs font-bold text-slate-500 uppercase mb-2">Año de Constitución</label>
                  <input
                    id="company-year"
                    type="number"
                    value={profileState.yearEstablished}
                    onChange={(e) => updateField('yearEstablished', Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <label htmlFor="company-region" className="block text-xs font-bold text-slate-500 uppercase mb-2">Comunidad Autónoma</label>
                  <input
                    id="company-region"
                    type="text"
                    value={profileState.region}
                    onChange={(e) => updateField('region', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <label htmlFor="company-province" className="block text-xs font-bold text-slate-500 uppercase mb-2">Provincia de Registro</label>
                  <input
                    id="company-province"
                    type="text"
                    value={profileState.province}
                    onChange={(e) => updateField('province', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FINANZAS Y TAMAÑO */}
          {activeStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
                Paso 2: Dimensiones de la Empresa (Cálculo de Categoría)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="company-employees" className="block text-xs font-bold text-slate-500 uppercase mb-2">Número de Empleados (Plantilla Regular)</label>
                  <input
                    id="company-employees"
                    type="number"
                    value={profileState.employeesCount}
                    onChange={(e) => handleEmployeesCountChange(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="company-revenue" className="block text-xs font-bold text-slate-500 uppercase mb-2">Facturación Anual (€)</label>
                  <input
                    id="company-revenue"
                    type="number"
                    value={profileState.annualRevenue}
                    onChange={(e) => handleRevenueChange(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="company-balance" className="block text-xs font-bold text-slate-500 uppercase mb-2">Balance Financiero Anual (€)</label>
                  <input
                    id="company-balance"
                    type="number"
                    value={profileState.annualBalance}
                    onChange={(e) => updateField('annualBalance', Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="company-type" className="block text-xs font-bold text-slate-500 uppercase mb-2">Tipo de Empresa Evaluada</label>
                  <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-900 font-extrabold flex items-center justify-between">
                    <span id="company-type">{profileState.businessType}</span>
                    <span className="text-[10px] bg-indigo-100 px-2 py-0.5 rounded text-indigo-850 font-bold uppercase tracking-wider">Calculado automáticamente</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: ACTIVIDAD ECONÓMICA */}
          {activeStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
                Paso 3: Actividad Comercial y Segmentos
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="company-sector" className="block text-xs font-bold text-slate-500 uppercase mb-2">Sector Económico</label>
                  <input
                    id="company-sector"
                    type="text"
                    value={profileState.sector}
                    onChange={(e) => updateField('sector', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="company-cnae" className="block text-xs font-bold text-slate-500 uppercase mb-2">Código CNAE Oficial</label>
                  <input
                    id="company-cnae"
                    type="text"
                    value={profileState.cnae}
                    onChange={(e) => updateField('cnae', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    placeholder="e.g. 6201"
                  />
                </div>
                <div>
                  <label htmlFor="company-scope" className="block text-xs font-bold text-slate-500 uppercase mb-2">Alcance de Mercado</label>
                  <select
                    id="company-scope"
                    value={profileState.marketScope}
                    onChange={(e) => updateField('marketScope', e.target.value)}
                    className="w-full border border-slate-200 bg-white rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Local">Local / Regional</option>
                    <option value="Nacional">Nacional</option>
                    <option value="Internacional">Internacional / Exportaciones directas</option>
                  </select>
                </div>
                <div className="flex items-center pt-8">
                  <input
                    id="company-exports"
                    type="checkbox"
                    checked={profileState.exports}
                    onChange={(e) => updateField('exports', e.target.checked)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                  />
                  <label htmlFor="company-exports" className="ml-3 text-sm font-bold text-slate-700">Realiza exportaciones de mercancías activamente</label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: NECESIDADES DE FINANCIACIÓN */}
          {activeStep === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
                Paso 4: Áreas Críticas que requieran Financiación Pública
              </h3>
              
              <p className="text-xs text-slate-400">
                Selecciona los ámbitos de necesidades tecnológicas o estructurales. El motor IA de AyudaMatch re-calculará las ayudas de matching inmediatamente.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {avNeeds.map((need) => {
                  const isChecked = profileState.needs.includes(need);
                  return (
                    <button
                      key={need}
                      onClick={() => handleToggleNeed(need)}
                      className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                        isChecked 
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 font-bold shadow-sm' 
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs font-semibold">{need}</span>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                        isChecked 
                          ? 'border-indigo-650 bg-indigo-600 text-white text-[10px] font-bold' 
                          : 'border-slate-300'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: PROYECTO INVERSIÓN PLANIFICADA */}
          {activeStep === 5 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
                Paso 5: Próximos Proyectos de Inversión previstos
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inv-amount" className="block text-xs font-bold text-slate-500 uppercase mb-2">Presupuesto Estimado Inversión (€)</label>
                  <input
                    id="inv-amount"
                    type="number"
                    value={profileState.plannedInvestment.amount}
                    onChange={(e) => updateInvestmentField('amount', Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="inv-date" className="block text-xs font-bold text-slate-500 uppercase mb-2">Fecha Estimada de Inicio</label>
                  <input
                    id="inv-date"
                    type="date"
                    value={profileState.plannedInvestment.expectedDate}
                    onChange={(e) => updateInvestmentField('expectedDate', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="inv-type" className="block text-xs font-bold text-slate-500 uppercase mb-2">Tipo de Activo o Proyecto</label>
                  <input
                    id="inv-type"
                    type="text"
                    value={profileState.plannedInvestment.investmentType}
                    onChange={(e) => updateInvestmentField('investmentType', e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g. Compra de máquina CNC o Implantación ERP"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="inv-desc" className="block text-xs font-bold text-slate-500 uppercase mb-2">Descripción Desglosada Narrativa</label>
                  <textarea
                    id="inv-desc"
                    value={profileState.plannedInvestment.description}
                    onChange={(e) => updateInvestmentField('description', e.target.value)}
                    rows={4}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    placeholder="Explica qué problemas resuelve esta inversión y detallará el hardware o servicios."
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: DOCUMENTACIÓN DISPONIBLE */}
          {activeStep === 6 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
                Paso 6: Gestión y Disponibilidad Documental
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex items-start gap-3">
                  <input
                    id="doc-chk-cif"
                    type="checkbox"
                    className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    defaultChecked={profileState.completionPercentage > 60}
                  />
                  <div>
                    <label htmlFor="doc-chk-cif" className="text-xs font-extrabold text-slate-800 block">Identificación Tributaria (Modelos 036 / CIF)</label>
                    <p className="text-[11px] text-slate-500 mt-1">Garantiza tener copia del apoderamiento y escrituras societarias completas.</p>
                  </div>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex items-start gap-3">
                  <input
                    id="doc-chk-tax"
                    type="checkbox"
                    className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    defaultChecked={profileState.completionPercentage > 80}
                  />
                  <div>
                    <label htmlFor="doc-chk-tax" className="text-xs font-extrabold text-slate-800 block">Certificado de estar al Corriente de la AEAT</label>
                    <p className="text-[11px] text-slate-500 mt-1">Documento clave. Se requiere expedición renovada cada 6 meses calendario.</p>
                  </div>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex items-start gap-3">
                  <input
                    id="doc-chk-ss"
                    type="checkbox"
                    className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    defaultChecked={profileState.completionPercentage > 85}
                  />
                  <div>
                    <label htmlFor="doc-chk-ss" className="text-xs font-extrabold text-slate-800 block">Certificado al corriente de Seguros de TGSS</label>
                    <p className="text-[11px] text-slate-500 mt-1">Verificación obligatoria para evitar multas de denegación directa.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center bg-indigo-900 text-white rounded-lg p-5 gap-3 items-center">
                <CheckCircle size={24} className="text-emerald-400 shrink-0" />
                <div className="text-left font-sans">
                  <p className="text-xs font-black">¡Perfil listo para validación cruzada!</p>
                  <p className="text-[11px] opacity-80 mt-0.5">El sistema ha completado su re-análisis del BOE. Puedes examinar tus subvenciones recomendadas actualizadas.</p>
                </div>
              </div>
            </div>
          )}

          {/* Stepper buttons down footer */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between">
            <button
              disabled={activeStep === 1}
              onClick={() => setActiveStep(prev => prev - 1)}
              className="px-5 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-xs font-extrabold hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              Anterior
            </button>
            
            {activeStep < 6 ? (
              <button
                onClick={() => setActiveStep(prev => prev + 1)}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-xs font-extrabold hover:bg-indigo-700 transition-colors"
              >
                Siguiente Paso
              </button>
            ) : (
              <div className="p-2 border border-emerald-200 bg-emerald-50 rounded-lg text-emerald-800 font-extrabold text-xs flex items-center gap-1.5 shadow-sm">
                <Save size={14} />
                <span>Perfil Guardado Correctamente</span>
              </div>
            )}
          </div>

        </div>

        {/* Informational helpful box (Col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Tip Card 1 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative">
            <div className="flex gap-3 text-blue-900 font-bold mb-4">
              <HelpCircle size={20} className="shrink-0" />
              <h4 className="font-sans text-xs uppercase tracking-tight font-extrabold mt-0.5">Sabor IA: Ayuda al Completar</h4>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {activeStep === 1 && "Ingresa el CIF exacto. Nuestro motor de matching cruzará bases de datos de la seguridad social para precargar plantillas de IAE asociadas automáticamente."}
              {activeStep === 2 && "El volumen de facturación y empleados es el criterio europeo definitorio para diferenciar microempresas de pymes medianas. CDTI exige solvencias superiores a 50.000€ de solvencia."}
              {activeStep === 3 && "Elegir correctamente el código CNAE previene inspecciones. Muchas ayudas están indexadas por códigos de industria específica con requerimientos."}
              {activeStep === 4 && "Los campos marcados influyen con un coeficiente del 40% en el cálculo general de compatibilidad. Escoge exclusivamente los urgentes."}
              {activeStep === 5 && "Detallar desgloses permite al editor de Borradores de Memoria IA redactar contenidos técnicos con descripciones precisas de hardware y plazos reales de ROI."}
              {activeStep === 6 && "Subir desde ya el CIF y Certificado AEAT previene pérdidas del 70% de tiempos de espera en convocatorias oficiales de Kit Digital de Red.es."}
            </p>

            <span className="text-[10px] font-mono text-slate-400 block border-t border-slate-200 pt-3 font-semibold">
              Tip: Se recomienda mantener un completado superior al 80%.
            </span>
          </div>

          {/* Alert Card Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex gap-3">
            <AlertCircle size={20} className="text-amber-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-amber-900 font-sans uppercase tracking-tight">Consejo de Auditoría</p>
              <p className="text-[11px] text-amber-700 leading-relaxed mt-1">
                La Junta de Andalucía exige que las sociedades cooperativas tengan domicilio efectivo local en pueblos o zonas rurales bajo el programa especial de fomento.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
