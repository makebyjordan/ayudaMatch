import { useState } from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  ChevronRight, 
  Save, 
  FileEdit, 
  BadgeHelp,
  CornerDownRight, 
  Wand2, 
  Lightbulb, 
  FileText,
  Clock,
  ExternalLink,
  RotateCw,
  RefreshCcw,
  BookOpenCheck
} from 'lucide-react';
import { AIDraft, ClientCompany, Grant } from '../types';

interface DraftsScreenProps {
  drafts: AIDraft[];
  client: ClientCompany;
  grants: Grant[];
  onUpdateDraftContent: (draftId: string, content: string, title?: string) => void;
  onAddDraft: (draft: Omit<AIDraft, 'id' | 'lastSaved'>) => void;
}

export default function DraftsScreen({
  drafts,
  client,
  grants,
  onUpdateDraftContent,
  onAddDraft
}: DraftsScreenProps) {
  const [selectedDraftId, setSelectedDraftId] = useState<string>(drafts[0]?.id || "draft-1");
  const [selectedGrantId, setSelectedGrantId] = useState<string>(grants[0]?.id || "grant-1");
  const [selectedAIScope, setSelectedAIScope] = useState<string>("Memoria Técnica Completa");
  const [customNotes, setCustomNotes] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiLogMessage, setApiLogMessage] = useState<string>("");

  // Get active editing draft content
  const currentDraft = drafts.find(d => d.id === selectedDraftId) || drafts[0];

  const handleEditorChange = (val: string) => {
    if (currentDraft) {
      onUpdateDraftContent(currentDraft.id, val);
    }
  };

  const handleTitleChange = (val: string) => {
    if (currentDraft) {
      onUpdateDraftContent(currentDraft.id, currentDraft.content, val);
    }
  };

  // Triggers server-side call to call Gemini /api/ai/generate
  const handleGenerateAIContent = async () => {
    setIsGenerating(true);
    setApiLogMessage("Consultando con el motor Gemini...");
    
    const activeGrant = grants.find(g => g.id === selectedGrantId) || grants[0];

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          grantTitle: activeGrant.title,
          companyName: client.name,
          companyProfile: client.profile,
          sectionRequested: selectedAIScope,
          extraNotes: customNotes
        })
      });

      const data = await response.json();
      
      if (data.text) {
        // Successfully got content from Gemini API (or gracefully handled simulated fallback)
        onUpdateDraftContent(currentDraft.id, data.text);
        setApiLogMessage(`Generado con éxito vía ${data.apiUsed}!`);
      } else {
        setApiLogMessage("Error al procesar el borrador.");
      }
    } catch (error) {
      console.error(error);
      setApiLogMessage("Error de red: sirviendo borrador local estructurado de forma simulada.");
    } finally {
      setIsGenerating(false);
      setTimeout(() => setApiLogMessage(""), 4000);
    }
  };

  // Triggers refiner server-side call `/api/ai/improve`
  const handleRefineText = async (command: string) => {
    if (!currentDraft) return;
    setIsGenerating(true);
    setApiLogMessage(`Mejorando texto: "${command}"...`);
    const activeGrant = grants.find(g => g.id === selectedGrantId) || grants[0];

    try {
      const response = await fetch('/api/ai/improve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: currentDraft.content,
          command,
          grantTitle: activeGrant.title,
          companyProfile: client.profile
        })
      });

      const data = await response.json();
      if (data.text) {
        onUpdateDraftContent(currentDraft.id, data.text);
        setApiLogMessage(`Texto adaptado correctamente vía ${data.apiUsed}!`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setApiLogMessage(""), 4500);
    }
  };

  const handleCreateNewBlankDraft = () => {
    const activeGrant = grants.find(g => g.id === selectedGrantId) || grants[0];
    onAddDraft({
      title: "Nuevo Borrador - Memoria",
      category: activeGrant.category,
      content: `### Nueva Memoria Técnica de Solicitud de Ayuda\n\n1. Introducción\nEscribe aquí tus primeros objetivos...\n\n2. Descripción del Proyecto\n`,
      grantId: activeGrant.id,
      companyId: client.id,
      progressPercent: 10
    });
  };

  const activeGrant = grants.find(g => g.id === selectedGrantId) || grants[0];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
            <span>Editor Inteligente</span>
            <ChevronRight size={12} />
            <span>AI Drafts &amp; Memorias</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
            Borradores Técnicos IA
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Redacción asistida interactiva para la convocatoria elegida utilizando la ficha del cliente {client.name}.
          </p>
        </div>
        
        {apiLogMessage && (
          <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-lg text-xs font-semibold flex items-center gap-1.5 animate-bounce-subtle">
            <Sparkles size={14} className="text-indigo-600 shrink-0" />
            <span>{apiLogMessage}</span>
          </div>
        )}
      </div>

      {/* Grid Layout conforming to Screen 2: Left Draft List, Center Writing, Right Assistant Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        
        {/* Left column Pane: Draft List (col-span-3) */}
        <section className="xl:col-span-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">Mis Borradores</h4>
            <span className="bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.5 rounded font-bold font-mono">
              {drafts.length}
            </span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[60vh] pr-1">
            {drafts.map((dr) => {
              const isSelected = dr.id === selectedDraftId;
              return (
                <button
                  key={dr.id}
                  onClick={() => setSelectedDraftId(dr.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex flex-col text-xs transition-all pointer-events-auto ${
                    isSelected 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 font-bold' 
                      : 'bg-white border-slate-200 hover:bg-slate-100/50 text-slate-600'
                  }`}
                >
                  <span className="font-semibold block leading-snug">{dr.title}</span>
                  <span className="text-[10px] text-slate-400 mt-1.5">Último cambio: {dr.lastSaved}</span>
                </button>
              );
            })}
          </div>

          <button 
            onClick={handleCreateNewBlankDraft}
            className="w-full py-2.5 bg-slate-200 hover:bg-slate-350 text-slate-800 rounded-xl text-xs font-semibold text-center border border-slate-300 transition-colors cursor-pointer mt-4"
          >
            + Iniciar Nuevo Borrador
          </button>
        </section>

        {/* Center column Pane: Editor canvas area (col-span-5) */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          {currentDraft ? (
            <div className="space-y-4 flex-1 flex flex-col">
              {/* Draft Custom Title Input */}
              <div>
                <label htmlFor="editor-draft-title" className="block text-[8px] font-mono text-slate-400 uppercase font-black tracking-widest mb-1.5">Título del Documento</label>
                <input
                  id="editor-draft-title"
                  type="text"
                  value={currentDraft.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full text-base font-bold text-slate-800 border-b border-slate-100 focus:outline-none focus:border-indigo-600 pb-2 bg-transparent"
                />
              </div>

              {/* Editor Textarea */}
              <div className="flex-1 flex flex-col mt-4">
                <div className="bg-slate-50 border-t border-r border-l border-slate-200 rounded-t-lg p-2.5 flex gap-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600/60 uppercase ml-1 block my-0.5">Toolbar</span>
                  <div className="h-4 w-px bg-slate-200 mx-1"></div>
                  <button title="Negrita" onClick={() => handleEditorChange(currentDraft.content + " **Negrita**")} className="text-[10px] px-2 font-black border hover:bg-slate-200 rounded">B</button>
                  <button title="Cursiva" onClick={() => handleEditorChange(currentDraft.content + " *itálica*")} className="text-[10px] px-2 italic border hover:bg-slate-200 rounded">I</button>
                  <button title="Título" onClick={() => handleEditorChange(currentDraft.content + "\n\n### Nuevo Subapartado\n")} className="text-[10px] px-1.5 font-bold border hover:bg-slate-200 rounded">H3</button>
                </div>
                <label htmlFor="editor-canvas-textarea" className="sr-only">Cuerpo del borrador</label>
                <textarea
                  id="editor-canvas-textarea"
                  value={currentDraft.content}
                  onChange={(e) => handleEditorChange(e.target.value)}
                  className="w-full flex-1 border border-slate-200 rounded-b-lg p-4 text-xs font-mono text-slate-700 leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none min-h-[350px]"
                />
              </div>
            </div>
          ) : (
            <p className="text-slate-400 text-xs py-10 text-center">No hay borrador activo elegido.</p>
          )}

          {/* Bottom auto-saved footer logs */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-mono">
            <span>Editor en formato Markdown (.md)</span>
            <span>Borrador persistido dinámicamente</span>
          </div>
        </section>

        {/* Right column Pane: Asistente IA control deck (col-span-4) */}
        <aside className="xl:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs">
          
          <div className="space-y-6">
            <div className="flex gap-2.5 text-blue-900 items-center">
              <BrainCircuit className="text-blue-900 shrink-0" size={20} />
              <h4 className="font-sans text-xs uppercase tracking-tight font-extrabold mt-0.5">Asistente IA Evaluador</h4>
            </div>

            {/* Target Selectors configs */}
            <div className="space-y-4 pt-2">
              <div>
                <label htmlFor="ai-grant-select" className="block text-[9px] font-mono text-slate-400 uppercase font-black tracking-widest mb-1.5">Bases Reguladoras de Convocatoria</label>
                <select
                  id="ai-grant-select"
                  value={selectedGrantId}
                  onChange={(e) => setSelectedGrantId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 focus:outline-none"
                >
                  {grants.map(g => <option key={g.id} value={g.id}>{g.title} ({g.organism})</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="ai-section-select" className="block text-[9px] font-mono text-slate-400 uppercase font-black tracking-widest mb-1.5">Apartado a Redactar</label>
                <select
                  id="ai-section-select"
                  value={selectedAIScope}
                  onChange={(e) => setSelectedAIScope(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 focus:outline-none"
                >
                  <option value="Memoria Técnica Completa">Memoria Técnica Completa</option>
                  <option value="Apartado 1: Resumen Ejecutivo">Resumen Ejecutivo</option>
                  <option value="Apartado 2: Plan de Inversiones">Justificación de Inversión y ROI</option>
                  <option value="Apartado 3: Empleo e Impacto Local">Impacto Social y Empleo Local</option>
                  <option value="Apartado 4: Trazabilidad Técnica TRL">Madurez Tecnológica (TRL)</option>
                </select>
              </div>

              <div>
                <label htmlFor="ai-custom-notes" className="block text-[9px] font-mono text-slate-400 uppercase font-black tracking-widest mb-1.5">Instrucciones Adicionales</label>
                <textarea
                  id="ai-custom-notes"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 focus:outline-none resize-none"
                  placeholder="e.g. Mencionar la auditoría de consumos de Málaga S.A..."
                />
              </div>
            </div>

            {/* Main generation buttons */}
            <button
              onClick={handleGenerateAIContent}
              disabled={isGenerating}
              className={`w-full py-3 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-md transition-all uppercase tracking-wider ${
                isGenerating 
                  ? 'bg-slate-400' 
                  : 'bg-gradient-to-r from-indigo-600 via-indigo-800 to-indigo-950 hover:opacity-90 animate-shimmer text-[#fff]'
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCcw size={14} className="animate-spin text-white" />
                  <span>Generando con Gemini...</span>
                </>
              ) : (
                <>
                  <Wand2 size={15} />
                  <span>Generar Borrador con IA</span>
                </>
              )}
            </button>

            {/* Quick Refiners actions */}
            <div className="space-y-2 border-t border-slate-200 pt-5">
              <span className="block text-[9px] font-mono text-slate-400 uppercase font-black tracking-widest mb-3">Acciones Rápidas de Adaptación</span>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  disabled={isGenerating || !currentDraft}
                  onClick={() => handleRefineText("Mejorar Redacción y Sintaxis")}
                  className="px-3 py-2 bg-white text-slate-700 hover:bg-slate-150 border border-slate-200 text-[10px] font-bold rounded-lg text-left inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Lightbulb size={11} className="text-amber-500" />
                  <span>Mejorar Redacción</span>
                </button>
                <button
                  disabled={isGenerating || !currentDraft}
                  onClick={() => handleRefineText("Adaptar a Bases Reguladoras")}
                  className="px-3 py-2 bg-white text-slate-700 hover:bg-slate-150 border border-slate-200 text-[10px] font-bold rounded-lg text-left inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <BookOpenCheck size={11} className="text-emerald-500" />
                  <span>Adaptar a Bases</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project Active Context card info */}
          <div className="mt-6 p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-sm text-[11px] text-slate-500">
            <p className="font-extrabold text-slate-700 uppercase text-[9px] tracking-wider mb-2 font-mono">Contexto del Proyecto Cargado:</p>
            <p>• Empresa: <strong className="text-indigo-700">{client.name}</strong></p>
            <p>• Sector: {client.sector}</p>
            <p>• Convocatoria: {activeGrant.title}</p>
            <p className="pt-1 text-indigo-600 font-bold">Compatible al {client.profileCompletion}%</p>
          </div>

        </aside>

      </div>
    </div>
  );
}
