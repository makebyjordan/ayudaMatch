import React, { useState, useRef } from 'react';
import { 
  FolderLock, 
  Upload, 
  Search, 
  Trash2, 
  Filter, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  CloudUpload,
  ArrowDownToLine,
  ChevronRight
} from 'lucide-react';
import { DocumentFile, ClientCompany } from '../types';

interface DocumentsScreenProps {
  documents: DocumentFile[];
  client: ClientCompany;
  onAddDocument: (doc: Omit<DocumentFile, 'id' | 'companyId' | 'companyName'>) => void;
  onDeleteDocument: (docId: string) => void;
}

export default function DocumentsScreen({
  documents,
  client,
  onAddDocument,
  onDeleteDocument
}: DocumentsScreenProps) {
  const [filterCategory, setFilterCategory] = useState<string>('Todas');
  const [searchDocName, setSearchDocName] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedUploadCategory, setSelectedUploadCategory] = useState<DocumentFile['category']>('Empresa');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter documents by company context & chosen tab category
  const clientDocs = documents.filter((doc) => doc.companyId === client.id);

  const filteredDocs = clientDocs.filter((doc) => {
    const matchesCategory = filterCategory === 'Todas' || doc.category === filterCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchDocName.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Unique document categories requested
  const CATEGORIES: DocumentFile['category'][] = [
    'Empresa',
    'Fiscal',
    'Laboral',
    'Proyecto',
    'Presupuestos',
    'Certificados',
    'Solicitudes',
    'Resoluciones'
  ];

  // Helper to retrieve color style for states
  const getStatusBadgeStyles = (status: DocumentFile['status']) => {
    switch (status) {
      case 'Válido':
        return { text: 'bg-emerald-50 text-emerald-850 border-emerald-200', label: 'Válido', icon: CheckCircle };
      case 'Caducado':
        return { text: 'bg-rose-50 text-rose-800 border-rose-200', label: 'Caducado', icon: AlertTriangle };
      case 'Pendiente de revisión':
        return { text: 'bg-amber-50 text-amber-800 border-amber-200', label: 'Pendiente', icon: Clock };
      default:
        return { text: 'bg-slate-100 text-slate-500 border-slate-200', label: 'Falta', icon: AlertTriangle };
    }
  };

  // Drag and drop event handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      handleSimulateUpload(droppedFile.name);
    }
  };

  const triggerManualChoose = () => {
    fileInputRef.current?.click();
  };

  const handleManualSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleSimulateUpload(e.target.files[0].name);
    }
  };

  const handleSimulateUpload = (fileName: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    // Simulate smart expiring date inside 1 year for certificates
    const nextYearDate = new Date();
    nextYearDate.setFullYear(nextYearDate.getFullYear() + 1);
    const expiresAtStr = selectedUploadCategory === 'Certificados' || selectedUploadCategory === 'Fiscal' 
      ? nextYearDate.toISOString().split('T')[0] 
      : null;

    onAddDocument({
      name: fileName,
      category: selectedUploadCategory,
      uploadedAt: todayStr,
      expiresAt: expiresAtStr,
      status: 'Pendiente de revisión',
      downloadUrl: '#'
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top title */}
      <div>
        <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase tracking-wide">
          <span>Gestión documental</span>
          <ChevronRight size={12} />
          <span>Ficheros digitales del cliente</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">
          Gestor Documental Inteligente
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Repositorio digital corporativo estructurado de {client.name}. Los documentos son analizados en segundo plano para verificar vigencia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Document main listings table (col-span-8) */}
        <section className="lg:col-span-8 space-y-6">
          
          {/* Quick tab filter row */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            <button
               onClick={() => setFilterCategory('Todas')}
               className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all border ${
                 filterCategory === 'Todas'
                   ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                   : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
               }`}
             >
               Todos ({clientDocs.length})
             </button>
             {CATEGORIES.map((cat) => {
               const count = clientDocs.filter(d => d.category === cat).length;
               return (
                 <button
                   key={cat}
                   onClick={() => setFilterCategory(cat)}
                   className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                     filterCategory === cat
                       ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                       : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                   }`}
                 >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Search bar inside list */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <input
              type="text"
              placeholder="Filtrar documentos cargados..."
              value={searchDocName}
              onChange={(e) => setSearchDocName(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Document Table list */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            {filteredDocs.length === 0 ? (
              <div className="p-16 text-center text-slate-400 font-sans" id="empty-documents-state">
                <FolderLock size={40} className="mx-auto text-slate-300 mb-4" />
                <p className="font-bold text-xs">No hay ficheros cargados en esta categoría</p>
                <p className="text-[11px] text-slate-400 mt-1">Usa la caja lateral derecha para arrastrar y subir un PDF de demostración rápidamente.</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse" id="documents-table">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Nombre del Fichero</th>
                    <th className="p-4 text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Categoría</th>
                    <th className="p-4 text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Fecha Carga</th>
                    <th className="p-4 text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Estado</th>
                    <th className="p-4 text-right text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {filteredDocs.map((doc) => {
                    const statusSpec = getStatusBadgeStyles(doc.status);
                    const StatusIcon = statusSpec.icon;
                    return (
                      <tr key={doc.id} className="text-xs text-slate-700 hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-semibold text-slate-800">
                          <div className="flex items-center gap-2.5">
                            <FileText size={16} className="text-indigo-600 shrink-0" />
                            <span className="truncate max-w-xs">{doc.name}</span>
                          </div>
                          {doc.applicationTitle && (
                            <span className="block text-[9px] text-indigo-500 font-mono font-medium mt-1 uppercase">Relación: {doc.applicationTitle}</span>
                          )}
                        </td>
                        <td className="p-4 font-medium text-slate-500">{doc.category}</td>
                        <td className="p-4 text-slate-500 font-mono">{new Date(doc.uploadedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${statusSpec.text}`}>
                            <StatusIcon size={11} className="shrink-0" />
                            <span>{statusSpec.label}</span>
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2 shrink-0">
                            <a 
                              href={doc.downloadUrl} 
                              download 
                              title="Descargar documento"
                              className="p-1 px-2 text-indigo-600 border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
                            >
                              <ArrowDownToLine size={13} />
                            </a>
                            <button
                              onClick={() => onDeleteDocument(doc.id)}
                              title="Eliminar del repositorio"
                              className="p-1 px-2 text-rose-600 border border-slate-200 hover:bg-rose-50 rounded-md transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

        </section>

        {/* Drag and drop interactive upload card selector (Col-span-4) */}
        <aside className="lg:col-span-4 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <h4 className="font-sans text-sm font-bold text-slate-800">
              Subir Nuevo Archivo
            </h4>

            {/* Selector de categoría */}
            <div>
              <label htmlFor="upload-category-selector" className="block text-[10px] font-mono text-slate-400 uppercase font-black mb-2">Categoría de Destino</label>
              <select
                id="upload-category-selector"
                value={selectedUploadCategory}
                onChange={(e) => setSelectedUploadCategory(e.target.value as DocumentFile['category'])}
                className="w-full border border-slate-200 bg-white rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Drag & Drop Canvas */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerManualChoose}
              className={`p-8 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                dragActive 
                  ? 'border-indigo-600 bg-indigo-50/60' 
                  : 'border-slate-350 bg-slate-50 hover:bg-slate-100/30'
              }`}
            >
              <CloudUpload size={32} className="text-slate-400 mb-3" />
              <p className="text-xs font-bold text-slate-800">Cargar Archivo de Demostración</p>
              <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">
                Arrastra o haz clic para simular la subida de un PDF, Word o XLS.
              </p>
              
              {/* Invisible native input for trigger */}
              <input 
                ref={fileInputRef}
                type="file" 
                className="hidden" 
                onChange={handleManualSelected} 
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg"
              />
            </div>

            {/* Status explanation lists */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 text-[11px] text-slate-500 space-y-2.5 leading-snug">
              <p className="font-bold text-slate-700">Reglas Oficiales del Gestor:</p>
              <p>• Los ficheros de categoría <strong>"Certificados"</strong> se auditan automáticamente contra la validez temporal oficial.</p>
              <p>• Una vez presentados, los documentos de un expediente se firman digitalmente con trazabilidad del token legal de España.</p>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
