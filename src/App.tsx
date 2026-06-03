import { useState, useEffect } from 'react';
import { 
  MOCK_CLIENT_COMPANIES, 
  MOCK_GRANTS, 
  INITIAL_MOCK_APPLICATIONS, 
  INITIAL_MOCK_DOCUMENTS, 
  INITIAL_MOCK_CALENDAR_EVENTS, 
  MOCK_ALERTS, 
  INITIAL_MOCK_DRAFTS 
} from './mockData';
import { 
  CompanyProfile, 
  Role, 
  Application, 
  ApplicationState, 
  DocumentFile, 
  AlertItem, 
  AIDraft, 
  Grant,
  ClientCompany
} from './types';

// Importing subcomponents
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import ProfileWizard from './components/ProfileWizard';
import GrantsScreen from './components/GrantsScreen';
import PipelineScreen from './components/PipelineScreen';
import DocumentsScreen from './components/DocumentsScreen';
import CalendarScreen from './components/CalendarScreen';
import AlertsScreen from './components/AlertsScreen';
import DraftsScreen from './components/DraftsScreen';
import ClientsScreen from './components/ClientsScreen';
import SettingsScreen from './components/SettingsScreen';

export default function App() {
  // Global App States
  const [currentTab, setTab] = useState<string>('dashboard');
  const [appMode, setAppMode] = useState<'empresa' | 'asesoria'>('asesoria');
  const [selectedClientId, setSelectedClientId] = useState<string>('sub-1');
  const [role, setRole] = useState<Role>('Admin');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Dynamic Transactional Datasets
  const [clients, setClients] = useState<ClientCompany[]>(MOCK_CLIENT_COMPANIES);
  const [grants, setGrants] = useState<Grant[]>(MOCK_GRANTS);
  const [applications, setApplications] = useState<Application[]>(INITIAL_MOCK_APPLICATIONS);
  const [documents, setDocuments] = useState<DocumentFile[]>(INITIAL_MOCK_DOCUMENTS);
  const [events, setEvents] = useState(INITIAL_MOCK_CALENDAR_EVENTS);
  const [alerts, setAlerts] = useState<AlertItem[]>(MOCK_ALERTS);
  const [drafts, setDrafts] = useState<AIDraft[]>(INITIAL_MOCK_DRAFTS);
  const [selectedGrantId, setSelectedGrantId] = useState<string | null>(null);

  // Sync client profile edits
  const handleUpdateClientProfile = (clientId: string, updatedProfile: CompanyProfile) => {
    setClients(prev => prev.map(c => {
      if (c.id === clientId) {
        return {
          ...c,
          profileCompletion: updatedProfile.completionPercentage,
          profile: updatedProfile
        };
      }
      return c;
    }));
  };

  // Switch app mode triggers
  useEffect(() => {
    if (appMode === 'empresa') {
      setSelectedClientId('sub-1'); // enforce default company's context
    }
  }, [appMode]);

  // Handle active client lookup
  const activeClient = clients.find(c => c.id === selectedClientId) || clients[0];

  // Pipeline Action 1: Applying to a grant
  const handleApplyGrant = (grant: Grant) => {
    const existing = applications.find(a => a.companyId === selectedClientId && a.grantId === grant.id);
    if (existing) {
      setTab('solicitudes');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const newApp: Application = {
      id: `app-${Date.now()}`,
      companyId: activeClient.id,
      companyName: activeClient.name,
      grantId: grant.id,
      grantTitle: grant.title,
      organism: grant.organism,
      estimatedAmount: grant.numberValue,
      assignedConsultant: activeClient.internalConsultant,
      deadline: grant.deadline !== "Sin fecha límite" ? grant.deadline : "2026-12-31",
      nextAction: "Primer análisis de bases reguladoras e inicio de redacción.",
      pendingDocuments: grant.requiredDocuments || ["Copia del C.I.F.", "Certificado AEAT"],
      status: 'Detectada',
      notes: "Oportunidad iniciada desde el recomendador de AyudaMatch IA.",
      activityLogs: [
        { date: todayStr + " 12:00", text: "Solicitud iniciada por el usuario", user: role }
      ],
      draftsCount: 0,
      progressPercent: 15,
      matchScore: 90
    };

    setApplications(prev => [newApp, ...prev]);

    // Create an alert logging this action
    const newAlert: AlertItem = {
      id: `alert-${Date.now()}`,
      title: "Nueva solicitud de expediente",
      description: `Se ha iniciado formalmente el expediente de ${grant.title} para ${activeClient.name}.`,
      createdAt: new Date().toISOString(),
      priority: 'Media',
      category: 'Solicitud iniciada',
      read: false,
      companyName: activeClient.name
    };
    setAlerts(prev => [newAlert, ...prev]);

    // Navigate to the solicitudes tab instantly
    setTab('solicitudes');
  };

  // Pipeline Action 2: Update application status stage
  const handleUpdateApplicationStatus = (appId: string, newStatus: ApplicationState) => {
    if (role === 'Viewer') return; // Read-only role constraint
    const todayStr = new Date().toISOString().split('T')[0];

    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: newStatus,
          activityLogs: [
            { 
              date: todayStr + " " + new Date().toLocaleTimeString('es-ES', {hour: '2-digit', minute:'2-digit'}), 
              text: `Expediente movido a la columna "${newStatus}"`, 
              user: role 
            },
            ...app.activityLogs
          ]
        };
      }
      return app;
    }));
  };

  // Pipeline Action 3: Edit application notes
  const handleUpdateApplicationNotes = (appId: string, notes: string) => {
    if (role === 'Viewer') return;
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          notes
        };
      }
      return app;
    }));
  };

  // Document Manager Action 1: Add new document uploaded
  const handleAddDocument = (newDoc: Omit<DocumentFile, 'id' | 'companyId' | 'companyName'>) => {
    if (role === 'Viewer') return;
    
    const doc: DocumentFile = {
      ...newDoc,
      id: `doc-${Date.now()}`,
      companyId: activeClient.id,
      companyName: activeClient.name
    };

    setDocuments(prev => [doc, ...prev]);

    // Push an alert system warning
    const newAlert: AlertItem = {
      id: `alert-${Date.now()}`,
      title: "Documento subido con éxito",
      description: `El documento "${doc.name}" se cargó en la sección de ${doc.category}.`,
      createdAt: new Date().toISOString(),
      priority: 'Baja',
      category: 'Documento procesado',
      read: false,
      companyName: activeClient.name
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  // Document Manager Action 2: Delete document
  const handleDeleteDocument = (docId: string) => {
    if (role === 'Viewer') return;
    setDocuments(prev => prev.filter(d => d.id !== docId));
  };

  // Alert Manager Actions
  const handleMarkRead = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, read: true } : a));
  };

  const handleClearAllRead = () => {
    setAlerts(prev => prev.filter(a => !a.read));
  };

  // AI draft editor content syncer
  const handleUpdateDraftContent = (draftId: string, content: string, title?: string) => {
    if (role === 'Viewer') return;
    setDrafts(prev => prev.map(dr => {
      if (dr.id === draftId) {
        return {
          ...dr,
          content,
          title: title || dr.title,
          lastSaved: "Justo ahora"
        };
      }
      return dr;
    }));
  };

  const handleAddDraft = (newDraft: Omit<AIDraft, 'id' | 'lastSaved'>) => {
    const draft: AIDraft = {
      ...newDraft,
      id: `draft-${Date.now()}`,
      lastSaved: "Hace 1 min"
    };
    setDrafts(prev => [draft, ...prev]);
    setSelectedClientId(draft.companyId);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex" id="main-layout-root">
      
      {/* 1. Left Sidebar Navigation */}
      <Sidebar 
        currentTab={currentTab} 
        setTab={setTab} 
        appMode={appMode}
        role={role}
        selectedClientId={selectedClientId}
        clientName={activeClient.name}
      />

      {/* 2. Primary Workspace Body */}
      <div className="flex-1 pl-[280px] flex flex-col min-h-screen">
        
        {/* Top Header Controls bar */}
        <Topbar 
          appMode={appMode}
          setAppMode={setAppMode}
          clients={clients}
          selectedClientId={selectedClientId}
          setSelectedClientId={setSelectedClientId}
          role={role}
          setRole={setRole}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Outer content container pad */}
        <main className="p-8 max-w-7xl w-full mx-auto flex-1 bg-slate-50/50 pb-16">
          
          {/* Dashboard view TAB */}
          {currentTab === 'dashboard' && (
            <Dashboard 
              client={activeClient}
              applications={applications}
              grants={grants}
              alerts={alerts}
              events={events}
              setTab={setTab}
              setSelectedGrantId={setSelectedGrantId}
              onApplyGrant={handleApplyGrant}
            />
          )}

          {/* Profile Wizard TAB */}
          {currentTab === 'perfil-empresa' && (
            <ProfileWizard 
              client={activeClient}
              onUpdateClientProfile={handleUpdateClientProfile}
            />
          )}

          {/* Recommended Grants list TAB */}
          {currentTab === 'ayudas' && (
            <GrantsScreen 
              grants={grants}
              client={activeClient}
              onApplyGrant={handleApplyGrant}
              selectedGrantId={selectedGrantId}
              setSelectedGrantId={setSelectedGrantId}
            />
          )}

          {/* Search tool alias TAB */}
          {currentTab === 'buscador' && (
            <GrantsScreen 
              grants={grants}
              client={activeClient}
              onApplyGrant={handleApplyGrant}
              selectedGrantId={selectedGrantId}
              setSelectedGrantId={setSelectedGrantId}
            />
          )}

          {/* Pipeline CRM pipeline TAB */}
          {currentTab === 'solicitudes' && (
            <PipelineScreen 
              applications={applications}
              clients={clients}
              grants={grants}
              appMode={appMode}
              activeClientId={selectedClientId}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              onUpdateApplicationNotes={handleUpdateApplicationNotes}
              onAddApplication={(cliId, gId) => {
                const targetG = grants.find(g => g.id === gId) || grants[0];
                handleApplyGrant(targetG);
              }}
            />
          )}

          {/* Documents manager TAB */}
          {currentTab === 'documentos' && (
            <DocumentsScreen 
              documents={documents}
              client={activeClient}
              onAddDocument={handleAddDocument}
              onDeleteDocument={handleDeleteDocument}
            />
          )}

          {/* Calendar planner TAB */}
          {currentTab === 'calendario' && (
            <CalendarScreen 
              events={events}
              client={activeClient}
            />
          )}

          {/* Warnings logs list TAB */}
          {currentTab === 'alertas' && (
            <AlertsScreen 
              alerts={alerts}
              client={activeClient}
              onMarkRead={handleMarkRead}
              onClearAll={handleClearAllRead}
            />
          )}

          {/* AI Drafting canvas editor TAB */}
          {currentTab === 'borradores-ia' && (
            <DraftsScreen 
              drafts={drafts}
              client={activeClient}
              grants={grants}
              onUpdateDraftContent={handleUpdateDraftContent}
              onAddDraft={handleAddDraft}
            />
          )}

          {/* Multi client consulting portal (Modo Asesoría only) */}
          {currentTab === 'clientes' && appMode === 'asesoria' && (
            <ClientsScreen 
              clients={clients}
              selectedClientId={selectedClientId}
              setSelectedClientId={setSelectedClientId}
              setTab={setTab}
            />
          )}

          {/* Settings configs TAB */}
          {currentTab === 'configuracion' && (
            <SettingsScreen 
              role={role}
              setRole={setRole}
              appMode={appMode}
              setAppMode={setAppMode}
            />
          )}

        </main>

      </div>
    </div>
  );
}
