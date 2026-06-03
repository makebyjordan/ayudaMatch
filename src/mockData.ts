import { ClientCompany, Grant, Application, DocumentFile, CalendarEvent, AlertItem, AIDraft } from './types';

export const CONSULTANCY_NAME = "Consultoría Demo";

// 3 Client Companies
export const MOCK_CLIENT_COMPANIES: ClientCompany[] = [
  {
    id: "sub-1",
    name: "TechHorizon Sevilla S.L.",
    sector: "Tecnológico",
    region: "Andalucía",
    profileCompletion: 85,
    compatibleGrantsCount: 5,
    activeApplicationsCount: 2,
    potentialAmount: 187000,
    pendingDocumentsCount: 2,
    urgentDeadline: "2026-06-15",
    internalConsultant: "Javier Domínguez",
    cif: "B91823456",
    profile: {
      name: "TechHorizon Sevilla S.L.",
      cif: "B91823456",
      legalForm: "S.L.",
      region: "Andalucía",
      province: "Sevilla",
      sector: "Tecnológico",
      cnae: "6201 - Actividades de programación informática",
      yearEstablished: 2021,
      employeesCount: 24,
      annualRevenue: 1250000,
      annualBalance: 650000,
      businessType: "PYME",
      services: ["Software de Gestión B2B", "Desarrollo de Software a Medida", "Sistemas Inteligentes"],
      targetClients: "Empresas industriales y comerciales medianas",
      marketScope: "Nacional",
      exports: true,
      needs: ["Digitalización", "Ciberseguridad", "Innovación", "Contratación", "I+D"],
      plannedInvestment: {
        amount: 450000,
        expectedDate: "2026-10-15",
        investmentType: "Infraestructuras Cloud e Inteligencia Artificial",
        description: "Adquisición e implantación de clústeres cloud dedicados a grandes volúmenes de datos con algoritmos predictivos."
      },
      completionPercentage: 85
    }
  },
  {
    id: "sub-2",
    name: "Al-Andalus Gourmet S.L.",
    sector: "Alimentación (Obrador)",
    region: "Andalucía",
    profileCompletion: 92,
    compatibleGrantsCount: 4,
    activeApplicationsCount: 1,
    potentialAmount: 34000,
    pendingDocumentsCount: 1,
    urgentDeadline: "2026-06-22",
    internalConsultant: "Javier Domínguez",
    cif: "B14987654",
    profile: {
      name: "Al-Andalus Gourmet S.L.",
      cif: "B14987654",
      legalForm: "S.L.",
      region: "Andalucía",
      province: "Córdoba",
      sector: "Alimentación (Obrador)",
      cnae: "1071 - Fabricación de pan y productos de pastelería",
      yearEstablished: 2018,
      employeesCount: 12,
      annualRevenue: 480000,
      annualBalance: 150000,
      businessType: "Microempresa",
      services: ["Fabricación artesanal de repostería andalusí", "Envasado artesanal gourmet", "Distribución a hostelería"],
      targetClients: "Tiendas delicatessen, hoteles de lujo, clientes particulares",
      marketScope: "Local",
      exports: false,
      needs: ["Maquinaria", "Digitalización", "Marketing", "Sostenibilidad"],
      plannedInvestment: {
        amount: 35000,
        expectedDate: "2026-08-01",
        investmentType: "Maquinaria de Envasado e Infraestructura Térmica",
        description: "Compra de envasadora de atmósfera modificada de bajo consumo para multiplicar la vida útil de los productos sin conservantes artificiales."
      },
      completionPercentage: 92
    }
  },
  {
    id: "sub-3",
    name: "MetalSur Málaga S.A.",
    sector: "Metalúrgico (Taller Industrial)",
    region: "Andalucía",
    profileCompletion: 70,
    compatibleGrantsCount: 3,
    activeApplicationsCount: 1,
    potentialAmount: 125000,
    pendingDocumentsCount: 3,
    urgentDeadline: "2026-07-20",
    internalConsultant: "Ana Ruiz",
    cif: "A29384756",
    profile: {
      name: "MetalSur Málaga S.A.",
      cif: "A29384756",
      legalForm: "S.A.",
      region: "Andalucía",
      province: "Málaga",
      sector: "Metalúrgico (Taller Industrial)",
      cnae: "2562 - Ingeniería mecánica por cuenta de terceros",
      yearEstablished: 2005,
      employeesCount: 48,
      annualRevenue: 3200000,
      annualBalance: 1200000,
      businessType: "PYME",
      services: ["Mecanizado de alta precisión", "Estructuras de acero de soporte", "Corte por agua y láser", "Plegado industrial"],
      targetClients: "Constructoras, sector aeronáutico y naval, fabricantes de automoción",
      marketScope: "Internacional",
      exports: true,
      needs: ["Maquinaria", "Formación", "Eficiencia energética", "Sostenibilidad", "Internacionalización"],
      plannedInvestment: {
        amount: 250000,
        expectedDate: "2026-12-01",
        investmentType: "Centro de Mecanizado por CNC y Placas Solares",
        description: "Incorporar un centro de mecanizado automatizado de 5 ejes y paneles solares industriales de autoconsumo fotovoltaico regulado."
      },
      completionPercentage: 70
    }
  }
];

// 12 Grants Demo
export const MOCK_GRANTS: Grant[] = [
  {
    id: "grant-1",
    title: "Kit Digital 2024",
    organism: "Red.es",
    description: "Subvenciones directas para la digitalización de pequeñas empresas, microempresas y autónomos mediante soluciones digitales del mercado.",
    maxAmount: "12.000 €",
    numberValue: 12000,
    difficulty: "Media",
    category: "Digitalización",
    timeToPrepare: "2 semanas",
    deadline: "2026-06-15",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbUGz-03QZIcuLmuh-IrIu2Cufzl83MoTCb6CWDGKAZhKQWCY0N3PdVZB6MAhN9OJwDDbVzlG7J0IVpn2pyJaIP1WNwumcEIzyxEq2ORoZPyeDJPR0N4hgtG-O6MNKxbVCpqJ1BSMeka5203VPyKlPyuqYyu37o4CBE18r2WUV9UKVDjviDiFoiXXVSvJ2KzPisKUU3I_d6w0dHf97oRkACrj9I76wWwpQLnJ0BAVHcU8V23SBmFCzhhflBQT1QM658SDxGt0r8ro",
    relevanceReason: "Tu empresa tiene declaradas necesidades de digitalización urgente y te faltan herramientas de colaboración y CRM.",
    scope: "Nacional",
    beneficiaries: ["Pymes de 1 a 49 empleados", "Autónomos de cualquier sector"],
    requirements: [
      "Estar en situación de alta de actividad comercial activa",
      "No tener la consideración de empresa en crisis",
      "Estar al corriente de pagos con la AEAT y Seguridad Social",
      "Disponer del test de Diagnóstico Digital de Acelera Pyme completo"
    ],
    subventedExpenses: [
      "Sitio Web y Presencia en Internet (hasta 2.000€)",
      "Comercio Electrónico (hasta 2.000€)",
      "Gestión de Redes Sociales (hasta 2.500€)",
      "Gestión de Procesos Integrados (hasta 6.000€)",
      "Factura Electrónica (hasta 1.000€)"
    ],
    subventedPercentage: "100%",
    openDate: "2024-01-10",
    closeDate: "2026-06-15",
    requiredDocuments: [
      "Certificado estar al corriente de la AEAT",
      "Certificado estar al corriente de la Seguridad Social",
      "Test diagnóstico AceleraPyme PDF",
      "Escrituras constitutivas del apoderamiento"
    ],
    stepsToApply: [
      "Completar el registro comercial básico en AceleraPyme",
      "Asociarte con un Agente Digitalizador Homologado",
      "Presentar la solicitud adjuntando los certificados actualizados",
      "Firmar el acuerdo de digitalización con el prestador"
    ],
    exclusionRisks: [
      "Haber recibido más de 300.000€ de ayudas de minimis en los últimos 3 años",
      "No justificar el apoderamiento legal del solicitante principal"
    ]
  },
  {
    id: "grant-2",
    title: "Ayudas I+D Innovación",
    organism: "CDTI",
    description: "Ayudas públicas financiadas para proyectos empresariales individuales de investigación industrial o desarrollo experimental.",
    maxAmount: "175.000 €",
    numberValue: 175000,
    difficulty: "Alta",
    category: "I+D",
    timeToPrepare: "5 semanas",
    deadline: "2026-07-20",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOo1mO4agNfqN6XwRWCVIpmfIYht-K-EMKSRkCoFVsQyd46raHPEp4Jn6OuLZkc2y_J8Ifu5EiaH3DSQoEqEP-OHSpwpgLh7kqD9Sr57SIY4s1eSokyyoB-Gr8KDtsg5VAIVwo3jF2PJnTjcPhoOFrOxdb4d_4jDTMSBXknW9Ux5GyuRZiIbbJR099oNJpciSrIrKeCGta8eIwiLaiU8H7WhsVAPe-K9sWZWm4Xqn2gAAheq738oa4stbcuvHht4gQx4MtV_Falt8",
    relevanceReason: "Encaja por tu presupuesto de inversión tecnológica de 450.000€ en tecnologías de inteligencia artificial para procesos.",
    scope: "Nacional (Andalucía cuenta con asignación especial)",
    beneficiaries: ["Empresas industriales y tecnológicas medianas", "Socio tecnológico externo subvencionado"],
    requirements: [
      "Proyecto de I+D viable con carácter innovador real demostrado",
      "Subcontratación obligatoria de centros de investigación o universidades (mínimo 10%)",
      "Garantías de solvencia económica demostrada o aval del 15%"
    ],
    subventedExpenses: [
      "Personal propio dedicado en exclusiva al proyecto",
      "Amortización de instrumental científico y equipos dedicados",
      "Investigación contractual y patentes externas"
    ],
    subventedPercentage: "85%",
    openDate: "2026-03-01",
    closeDate: "2026-07-20",
    requiredDocuments: [
      "Memoria Técnica de I+D firmada por doctor universitario experto",
      "Presupuesto narrativo exhaustivo por partidas y fases",
      "Cuentas auditadas de los dos últimos ejercicios corporativos"
    ],
    stepsToApply: [
      "Publicar la expresión de interés tecnológico en la sede electrónica CDTI",
      "Obtener la validación del dictamen de impacto medioambiental",
      "Firmar electrónicamente y enviar la propuesta definitiva con la memoria"
    ],
    exclusionRisks: [
      "Falta de novedad tecnológica real en comparación con alternativas de mercado",
      "Incapacidad estructural de justificar la autofinanciación exigida"
    ]
  },
  {
    id: "grant-3",
    title: "Préstamos Jóvenes Emprendedores",
    organism: "ENISA",
    description: "Financiación sin avales para startups y pymes con potencial de crecimiento de jóvenes menores de 40 años para impulsar nuevos modelos.",
    maxAmount: "75.000 €",
    numberValue: 75000,
    difficulty: "Baja",
    category: "Digitalización",
    timeToPrepare: "3 semanas",
    deadline: "2026-12-31",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdHzDniimmN20ypU4tMAyxQxV5976VTPOr9gY_gZX1HVRBZ48QufggBcjlmd55jROQG5b1ytOIRvKyyfcCZ56fu2vZxcw-G7Y8UTbQMv1xj7hyvPHoZbWfJRzKNY_5abGoquKBQXvxnCQGJZTI3o6Z9cYSgAY1aqUoFkZq5SrueOznHDBLQFj63F9QY0IIQHt71DLhACpUVOsvN4SBkn3N3fVfmLOdq9Rc60Wj0FZJF_xQP1JgUcKeLI8CDFVsT_VEXm2Xjb-jBds",
    relevanceReason: "La forma jurídica, edad de los socios y los objetivos de startup de Sevilla encajan en la modalidad de préstamos participativos.",
    scope: "Nacional",
    beneficiaries: ["Socio directo menor de 40 años con mayoría de control", "Menos de 24 meses constituidos comercialmente"],
    requirements: [
      "Plan de negocio sólido y financieramente viable estructurado",
      "Cofinanciación por parte de los socios, igual o similar a la cuantía"
    ],
    subventedExpenses: [
      "Activos fijos técnicos y circulante operativo básico",
      "Diseño y desarrollo de los planes de marketing iniciales"
    ],
    subventedPercentage: "100%",
    openDate: "2026-01-01",
    closeDate: "2026-12-31",
    requiredDocuments: [
      "Plan de Empresa en formato estándar ENISA",
      "Informe de vida laboral corporativa",
      "Historial de cuentas integrado"
    ],
    stepsToApply: [
      "Subir el plan empresarial a la herramienta ENISA Portal",
      "Pasar la entrevista telemática de análisis de viabilidad financiera",
      "Formalización notarial tras la resolución estimatoria del comité"
    ],
    exclusionRisks: [
      "Haber incurrido en descubiertos financieros graves en ficheros públicos",
      "Que los socios fundadores superen el límite estricto de edad al formalizar"
    ]
  },
  {
    id: "grant-4",
    title: "EIC Accelerator 2024",
    organism: "Horizon Europe",
    description: "Financiación e inversión híbrida destinada a innovaciones disruptivas globales de alto impacto capaces de transformar mercados enteros.",
    maxAmount: "2.5M €",
    numberValue: 2500000,
    difficulty: "Muy Alta",
    category: "Innovación",
    timeToPrepare: "10 semanas",
    deadline: "2026-06-04",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCR6rqxvT34rHN_nnyQa4kqoZ22vzD6EkHsB6Cwsal19JlUUstDaJ_4iEJ_uW5yUREMszRXenauA9rsPM1gpqaMr1YmXIYHboWQUIs3ZFjmnOaYwGTxsz4DaIjY_sCeTD46m-VyDvnGUIx-_96Lt2_3PGTVVBrnQO0yqRV2y0Zqj4aLI95wOgaJQcFTIM-3I2HljUfjpB0NaJ3wa5lQkdLVDP5nJSk-mNo6OKzhVakkuR-GFFMxkfRQdqkZ_Ys1zYMGv_sUuRtdSIY",
    relevanceReason: "Para tu proyecto tecnológico, ofrece dotaciones de subvención de capital que aceleran significativamente el salto global.",
    scope: "Europeo",
    beneficiaries: ["Pymes profundamente innovadoras (DeepTech)", "Startups con potencial de hiper-escalabilidad mundial"],
    requirements: [
      "Haber superado con éxito el nivel de madurez tecnológica TRL 5/6",
      "Demostrar que la innovación es disruptiva e internacionalmente líder"
    ],
    subventedExpenses: [
      "Diseño prototipo final avanzado, pruebas de campo clínico o ingeniería",
      "Operativa comercial internacional e inversión en equipos técnicos"
    ],
    subventedPercentage: "70%",
    openDate: "2026-01-15",
    closeDate: "2026-06-04",
    requiredDocuments: [
      "Presentación en formato Pitch Deck interactivo en inglés",
      "Memory technical de 50 páginas sobre objetivos y mercados",
      "Vídeo corto explicativo del equipo fundador y las ventajas exclusivas"
    ],
    stepsToApply: [
      "Enviar la solicitud corta inicial (Pitch Deck y vídeo)",
      "Si aprueba, redactar la propuesta completa y presentarla al panel",
      "Defensa presencial ante el jurado internacional en Bruselas"
    ],
    exclusionRisks: [
      "Que el jurado determine que la tecnología es incremental y no disruptiva",
      "Falta de equipo gestor internacional capacitado para grandes escalados"
    ]
  },
  {
    id: "grant-5",
    title: "ICEX Next",
    organism: "ICEX",
    description: "Ayudas para el diseño de planes de internacionalización de pymes españolas que cuenten con producto propio y potencial exportador neto.",
    maxAmount: "24.000 €",
    numberValue: 24000,
    difficulty: "Media",
    category: "Internacionalización",
    timeToPrepare: "3 semanas",
    deadline: "2026-06-25",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMPRxxL93ZrIvS6g2iCKjhqsiGSusWD2b95Tg9vErgh3axeWadQsXT2oNJ-zDA_ZtSIK_Ea_H3eJETCrM-jvqeymGWC6wYR3-rYkdZZX4uIl2ruZsZ04bbGQiaA-b3bVNQAdfw-tVNEtpraNK9hYpNv-SVe-Q0FU2Ugdc-Fggkw4hXY-BXAcCANvHD-5HxlI9RbbZw8spmISyiT9yCC2vd_fG-4yPx1i8fK0BXDPaHhmeRqkJKMcLSbpv2MlhePqv5rSeu1hiIRaI",
    relevanceReason: "Ideal para el taller industrial de Málaga, que busca consolidar mercados extranjeros y requiere personal directivo dedicado.",
    scope: "Nacional",
    beneficiaries: ["Pymes con exportaciones o planes estratégicos avanzados", "Empresas con facturación superior a 300.000€"],
    requirements: [
      "Contar con personal interno capacitado o un gestor exportador cualificado",
      "Tener marca propia registrada apta para comercio transfronterizo"
    ],
    subventedExpenses: [
      "Consultoría externa estratégica en comercio exterior",
      "Gastos de promoción, material publicitario, asistencia a ferias"
    ],
    subventedPercentage: "60%",
    openDate: "2026-02-10",
    closeDate: "2026-06-25",
    requiredDocuments: [
      "Plan preliminar de selección de países objetivo",
      "Memoria de capacidad productiva e histórico facturación marcas"
    ],
    stepsToApply: [
      "Solicitud telemática adjuntando los antecedentes de exportación",
      "Asignación de gestor consultor homologado por el ICEX",
      "Diseño final de gastos a cofinanciar bajo la tutela autorizada"
    ],
    exclusionRisks: [
      "Trabajar en exclusiva para terceros con nulo margen de decisión física",
      "Inexistencia de un e-commerce o canal propio preparado"
    ]
  },
  {
    id: "grant-6",
    title: "Activa Ciberseguridad",
    organism: "Min. Economía",
    description: "Ayudas en especie de diagnóstico y asesoramiento especializado para pymes que busquen robustecer su seguridad industrial.",
    maxAmount: "Service Voucher",
    numberValue: 8000,
    difficulty: "Baja",
    category: "Ciberseguridad",
    timeToPrepare: "1 semana",
    deadline: "2026-11-30",
    status: "Abierta",
    logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeeZaqrgl9svskrKdwmSOISoZdQIIHf8eImI2R5Ql-osMuUessZTMorkxsR9LKiLeBgSuuodP1bI3Yz-DEhLCRfQ0tdookfL_-r1jvf9MElBjNKb4CrzyRdJRPR76764NJtOh81BBkInPiXf7sTmqTCduOHiTOyZZZARCoOZ2Y14Ve4cVOAbjfwIB0k113jxdasM0naRhJ0Cd5lOJw7wwSrtMp9g4Igb5qTn8Q9MaWr_yVkGEKEQ1fITCCbt1OEAQg8dDQ994J_gY",
    relevanceReason: "Tu empresa tecnológica de Sevilla trabaja con grandes repositorios de datos de clientes, por lo que este asesoramiento es ideal.",
    scope: "Nacional",
    beneficiaries: ["Pymes industriales y de servicios de cualquier tamaño", "Debe tener al menos 3 empleados dados de alta"],
    requirements: [
      "Aceptar que el servicio de auditoría sea de consultoras acreditadas",
      "Comprometerse a implementar una de las soluciones recomendadas"
    ],
    subventedExpenses: [
      "Voucher de consultoría integral equivalente a un valor de 9.120€"
    ],
    subventedPercentage: "100%",
    openDate: "2026-02-01",
    closeDate: "2026-11-30",
    requiredDocuments: [
      "Inscripción formal mediante la ventanilla única",
      "Documentación justificativa de la vida laboral media de la firma"
    ],
    stepsToApply: [
      "Inscribir la empresa en la web del MINCOTUR",
      "Selección asistida del consultor asignado en el portal",
      "Recibir las auditorías en remoto y física entregando informes finales"
    ],
    exclusionRisks: [
      "Duplicación de servicios si ya has recibido el Kit Digital para seguridad",
      "Inactividad o cese del CIF durante el periodo de auditoría industrial"
    ]
  },
  {
    id: "grant-7",
    title: "Ayudas de contratación indefinida",
    organism: "Junta de Andalucía",
    description: "Ayudas autonómicas destinadas a fomentar la contratación estable y de calidad de personas desempleadas por parte de pymes.",
    maxAmount: "8.000 €",
    numberValue: 8000,
    difficulty: "Baja",
    category: "Contratación",
    timeToPrepare: "1 semana",
    deadline: "2026-09-30",
    status: "Abierta",
    relevanceReason: "La startup de Sevilla planea subir su plantilla en 5 personas en el tercer trimestre de este año.",
    scope: "Autonómica (Andalucía)",
    beneficiaries: ["Empresas con centros de trabajo activos de Andalucía", "Autónomos con empleados a su cargo formalizados"],
    requirements: [
      "El contrato formal debe ser de carácter indefinido indefinido a jornada completa",
      "Mantener el puesto de trabajo subvencionado por un plazo mínimo de 18 meses"
    ],
    subventedExpenses: ["Subvención por trabajador contratado equivalente"],
    subventedPercentage: "100%",
    openDate: "2026-01-01",
    closeDate: "2026-09-30",
    requiredDocuments: ["Contrato laboral formalizado", "Historias clínicas de cotización"],
    stepsToApply: ["Completar contratación", "Subir justificante de alta de cotización Tesorería"],
    exclusionRisks: ["Despido improcedente declarado antes de formalizar la ayuda"]
  },
  {
    id: "grant-8",
    title: "Ayuda para el fomento de Maquinaria Moderna",
    organism: "Junta de Andalucía",
    description: "Subvenciones específicas para la adquisición de bienes de equipo y nueva maquinaria técnica eficiente destinados a la industria regional.",
    maxAmount: "50.000 €",
    numberValue: 50000,
    difficulty: "Media",
    category: "Maquinaria",
    timeToPrepare: "3 semanas",
    deadline: "2026-08-30",
    status: "Abierta",
    relevanceReason: "El obrador de Córdoba tiene un plan de compra de 35.000€ en maquinaria que encaja perfectamente aquí.",
    scope: "Autonómica (Andalucía)",
    beneficiaries: ["Microempresas agroalimentarias e industriales activas"],
    requirements: ["Facturas proforma de distribuidores autorizados oficiales españoles"],
    subventedExpenses: ["Maquinaria envasadora, hornos industriales, cintas transportadoras"],
    subventedPercentage: "50%",
    openDate: "2026-03-15",
    closeDate: "2026-08-30",
    requiredDocuments: ["Tres presupuestos de distintos distribuidores", "Memoria del proyecto"],
    stepsToApply: ["Presentar solicitudes", "Instalación física e inspección final técnica"],
    exclusionRisks: ["Adquirir máquinas de segunda mano no autorizadas explícitamente"]
  },
  {
    id: "grant-9",
    title: "Incentivos eficiencia energética",
    organism: "IDEA / Junta de Andalucía",
    description: "Ahorro energético mediante tecnologías inteligentes en procesos, climatización y autoconsumo fotovoltaico industrial.",
    maxAmount: "120.000 €",
    numberValue: 120000,
    difficulty: "Alta",
    category: "Sostenibilidad",
    timeToPrepare: "4 semanas",
    deadline: "2026-10-30",
    status: "Abierta",
    relevanceReason: "Tanto el taller de Málaga como el obrador de Córdoba buscan reducir su factura de luz con placas o equipos térmicos.",
    scope: "Autonómica (Andalucía)",
    beneficiaries: ["Cualquier pyme con elevado consumo eléctrico industrial"],
    requirements: ["Auditoría de energía realizada por ingeniero industrial colegiado"],
    subventedExpenses: ["Paneles solares fotovoltaicos, luminarias LED industriales, aislamientos"],
    subventedPercentage: "40%",
    openDate: "2026-02-01",
    closeDate: "2026-10-30",
    requiredDocuments: ["Memoria de impacto de huella carbónica", "Presupuesto de ingeniería"],
    stepsToApply: ["Solicitud con el proyecto visado", "Instalación", "Declaración de consumo auditado"],
    exclusionRisks: ["Que el ahorro estimado final neto sea inferior al 15%"]
  },
  {
    id: "grant-10",
    title: "Ayudas de Formación Digital y Técnica",
    organism: "SEPE / Junta de Andalucía",
    description: "Subvenciones directas para impartir cursos y programas formativos en competencias tecnológicas específicas para plantillas.",
    maxAmount: "15.000 €",
    numberValue: 15000,
    difficulty: "Baja",
    category: "Formación",
    timeToPrepare: "2 semanas",
    deadline: "2026-11-15",
    status: "Próxima",
    relevanceReason: "Ideal para el taller de Málaga para cualificar a sus torneros CNC en nuevas tecnologías 3D integradas.",
    scope: "Nacional",
    beneficiaries: ["Plantillas en activo cotizando régimen general español"],
    requirements: ["Empresa docente certificada con código homologado"],
    subventedExpenses: ["Honorarios docentes, materiales, alquiler de aulas virtuales"],
    subventedPercentage: "100%",
    openDate: "2026-07-01",
    closeDate: "2026-11-15",
    requiredDocuments: ["Programa de contenidos académicos detallado", "Contratos docentes"],
    stepsToApply: ["Inscribirse como gestor formativo", "Realizar la impartición", "Adjuntar control firmas"],
    exclusionRisks: ["Cursos que no tengan relación directa con la actividad económica"]
  },
  {
    id: "grant-11",
    title: "Ayuda para el fomento de Marketing Digital",
    organism: "Cámaras de Comercio (Andalucía)",
    description: "Subvenciones para implantar estrategias de e-commerce e internacionalización mediante marketing digital y SEO.",
    maxAmount: "6.000 €",
    numberValue: 6000,
    difficulty: "Baja",
    category: "Marketing",
    timeToPrepare: "1 semana",
    deadline: "2026-07-15",
    status: "Abierta",
    relevanceReason: "El obrador de Córdoba necesita un canal de e-commerce de productos gourmet que ayude a vender a toda España.",
    scope: "Provincial",
    beneficiaries: ["Comercio minorista y obradores de dulces/panadería"],
    requirements: ["Haber seleccionado un proveedor de marketing digital certificado"],
    subventedExpenses: ["Creación web e-commerce, campañas de búsqueda, SEO local"],
    subventedPercentage: "70%",
    openDate: "2026-04-01",
    closeDate: "2026-07-15",
    requiredDocuments: ["Memoria de diagnóstico comercial firmada", "Facturas y justificantes bancarios"],
    stepsToApply: ["Registrarse en la sede de Cámaras", "Ejecutar la inversión", "Subvertir facturas"],
    exclusionRisks: ["Uso de proveedores extranjeros sin CIF fiscalmente deducible en España"]
  },
  {
    id: "grant-12",
    title: "Ayuda Emprendedores de Autoempleo",
    organism: "Junta de Andalucía",
    description: "Ayuda a fondo perdido para la puesta en marcha de actividades profesionales autónomas por primera vez o tras largo desempleo.",
    maxAmount: "5.500 €",
    numberValue: 5500,
    difficulty: "Baja",
    category: "Formación",
    timeToPrepare: "1 semana",
    deadline: "2026-12-15",
    status: "Pendiente de convocatoria",
    relevanceReason: "Importante para nuevos colaboradores externos o socios autónomos que arranquen este año en Andalucía.",
    scope: "Autonómica (Andalucía)",
    beneficiaries: ["Desempleados de larga duración o emprendedores que inicien alta autónomo"],
    requirements: ["Mantener el alta de autónomo ininterrumpido por 12 meses"],
    subventedExpenses: ["Consolidación de cuotas, equipamiento comercial básico, gastos notorias"],
    subventedPercentage: "100%",
    openDate: "2026-09-01",
    closeDate: "2026-12-15",
    requiredDocuments: ["Plan de viabilidad de autoempleo", "Certificados de desempleo previo"],
    stepsToApply: ["Darse de alta", "Solicitar la subvención de pago único dentro de los 30 días"],
    exclusionRisks: ["Darse de baja de autónomos antes de cumplir el plazo estricto de 1 año"]
  }
];

// Initial Applications Across Various States
export const INITIAL_MOCK_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    companyId: "sub-1",
    companyName: "TechHorizon Sevilla S.L.",
    grantId: "grant-1",
    grantTitle: "Kit Digital 2024",
    organism: "Red.es",
    estimatedAmount: 12000,
    assignedConsultant: "Javier Domínguez",
    deadline: "2026-06-15",
    nextAction: "Entrega Memoria Técnica Kit Digital. Se requiere firma digital de los apoderados.",
    pendingDocuments: ["Certificado estar al corriente AEAT", "Certificado test diagnóstico AceleraPyme PDF"],
    status: "Documentación pendiente",
    notes: "Falta recabar la firma digital avanzada de Joan Doe (administrador único de TechHorizon) en el Anexo IV para poder validar la propuesta final ante Red.es.",
    activityLogs: [
      { date: "2026-06-03 10:24", text: "Asistente IA generó un borrador preliminar de Memoria Técnica para el proyecto de digitalización", user: "AyudaMatch IA" },
      { date: "2026-06-02 16:45", text: "Se asignó formalmente la solicitud al consultor principal Javier Domínguez", user: "Ana Ruiz" },
      { date: "2026-06-02 09:12", text: "El motor de matching detectó compatibilidad del 95% para este perfil", user: "Sabor de IA" }
    ],
    draftsCount: 1,
    progressPercent: 85,
    matchScore: 95
  },
  {
    id: "app-2",
    companyId: "sub-1",
    companyName: "TechHorizon Sevilla S.L.",
    grantId: "grant-2",
    grantTitle: "Ayudas I+D Innovación",
    organism: "CDTI",
    estimatedAmount: 175000,
    assignedConsultant: "Javier Domínguez",
    deadline: "2026-07-20",
    nextAction: "Validación de la memoria técnica de Big Data por parte del socio universitario externo.",
    pendingDocuments: ["Memoria Técnica académica firmada", "Presupuesto narrativo por fases", "Cuentas auditadas 2024-2025"],
    status: "En análisis",
    notes: "Proyecto complejo. Ya se integró la descripción básica de la inversión tecnológica estimada en 450.000€.",
    activityLogs: [
      { date: "2026-06-03 11:30", text: "Subido el desglose básico de partidas de inversión cloud", user: "Javier Domínguez" },
      { date: "2026-06-01 10:00", text: "Solicitud iniciada automáticamente tras completar datos de perfil", user: "Saber de IA" }
    ],
    draftsCount: 0,
    progressPercent: 30,
    matchScore: 88
  },
  {
    id: "app-3",
    companyId: "sub-2",
    companyName: "Al-Andalus Gourmet S.L.",
    grantId: "grant-8",
    grantTitle: "Ayuda para el fomento de Maquinaria Moderna",
    organism: "Junta de Andalucía",
    estimatedAmount: 17500, // 50% of 35.000 EUR
    assignedConsultant: "Javier Domínguez",
    deadline: "2026-08-30",
    nextAction: "Subir presupuestos oficiales de los proveedores de envasadora térmica.",
    pendingDocuments: ["Tres presupuestos de distintos distribuidores"],
    status: "Detectada",
    notes: "Plan de envasadora de atmósfera garantizado. Es ideal para que escalen sus ventas gourmet a nivel nacional.",
    activityLogs: [
      { date: "2026-06-02 18:22", text: "Nueva ayuda compatible detectada por el motor de matching", user: "Motor de Matching" }
    ],
    draftsCount: 0,
    progressPercent: 10,
    matchScore: 92
  },
  {
    id: "app-4",
    companyId: "sub-3",
    companyName: "MetalSur Málaga S.A.",
    grantId: "grant-9",
    grantTitle: "Incentivos eficiencia energética",
    organism: "IDEA / Junta de Andalucía",
    estimatedAmount: 100000, // 40% of 250.000 EUR investment
    assignedConsultant: "Ana Ruiz",
    deadline: "2026-10-30",
    nextAction: "Contratación de ingeniero industrial externo e inicio de auditoría de consumos.",
    pendingDocuments: ["Auditoría de energía visada", "Certificados tributarios Málaga S.A."],
    status: "Detectada",
    notes: "El cliente de Málaga busca reducir el elevado consumo eléctrico con la instalación de paneles solares fotovoltaicos.",
    activityLogs: [
      { date: "2026-06-01 14:00", text: "Creada ficha de oportunidad compatible de eficiencia regional", user: "Ana Ruiz" }
    ],
    draftsCount: 0,
    progressPercent: 15,
    matchScore: 82
  }
];

// Initial Documents
export const INITIAL_MOCK_DOCUMENTS: DocumentFile[] = [
  {
    id: "doc-1",
    name: "CIF_TechHorizon_Sevilla.pdf",
    category: "Empresa",
    uploadedAt: "2026-05-10",
    expiresAt: null,
    status: "Válido",
    companyId: "sub-1",
    companyName: "TechHorizon Sevilla S.L.",
    downloadUrl: "#"
  },
  {
    id: "doc-2",
    name: "Certificado_Hacienda_Estar_al_Corriente_AEAT.pdf",
    category: "Fiscal",
    uploadedAt: "2026-03-01",
    expiresAt: "2026-05-01", // expired!
    status: "Caducado",
    companyId: "sub-1",
    companyName: "TechHorizon Sevilla S.L.",
    downloadUrl: "#"
  },
  {
    id: "doc-3",
    name: "Escrituras_Constitución_Socio_Autónomo.pdf",
    category: "Empresa",
    uploadedAt: "2026-04-12",
    expiresAt: null,
    status: "Válido",
    companyId: "sub-2",
    companyName: "Al-Andalus Gourmet S.L.",
    downloadUrl: "#"
  },
  {
    id: "doc-4",
    name: "Presupuesto_Envasadora_CórdobaGourmet.pdf",
    category: "Presupuestos",
    uploadedAt: "2026-06-02",
    expiresAt: null,
    status: "Pendiente de revisión",
    companyId: "sub-2",
    companyName: "Al-Andalus Gourmet S.L.",
    applicationId: "app-3",
    applicationTitle: "Ayuda para el fomento de Maquinaria Moderna",
    downloadUrl: "#"
  }
];

// Calendar Events
export const INITIAL_MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Entrega Memoria Técnica Kit Digital",
    type: "Límite Ayuda",
    date: "2026-06-15",
    description: "Fecha límite estricta para adjuntar las firmas y formalizar la solicitud de Kit Digital 2024.",
    priority: "Alta",
    companyName: "TechHorizon Sevilla S.L."
  },
  {
    id: "cal-2",
    title: "Vencimiento Certificado AEAT Hacienda",
    type: "Vencimiento Documento",
    date: "2026-05-01",
    description: "El certificado de estar al corriente de pagos ha caducado. Es crítico solicitar y subir uno nuevo.",
    priority: "Alta",
    companyName: "TechHorizon Sevilla S.L."
  },
  {
    id: "cal-3",
    title: "CDTI Ayudas I+D - Cierre de Convocatoria",
    type: "Límite Ayuda",
    date: "2026-07-20",
    description: "Fin de plaza oficial del CDTI para proyectos industriales de desarrollo experimental.",
    priority: "Media",
    companyName: "TechHorizon Sevilla S.L."
  },
  {
    id: "cal-4",
    title: "Requerimiento: Subsanar IAE modelo 036",
    type: "Requerimiento",
    date: "2026-06-22",
    description: "Se requiere justificación del alta del epígrafe CNAE correcto correspondiente para Al-Andalus Gourmet.",
    priority: "Alta",
    companyName: "Al-Andalus Gourmet S.L."
  }
];

// Alerts
export const MOCK_ALERTS: AlertItem[] = [
  {
    id: "alert-1",
    title: "Urgente: Plazo de subsanación",
    description: "Falta la firma avanzada en el Anexo IV de la memoria de Kit Digital para TechHorizon Sevilla.",
    createdAt: "2026-06-03T10:24:00Z",
    priority: "Crítica",
    category: "Solicitud bloqueada",
    read: false,
    companyName: "TechHorizon Sevilla S.L."
  },
  {
    id: "alert-2",
    title: "Nuevo Match: IA detectó ayuda compatible",
    description: "El motor de matching integrado ha descubierto una nueva convocatoria del BOE para proyectos de I+D+i en Andalucía.",
    createdAt: "2026-06-03T08:15:00Z",
    priority: "Media",
    category: "Nueva ayuda compatible",
    read: false,
    companyName: "TechHorizon Sevilla S.L."
  },
  {
    id: "alert-3",
    title: "Documento validado",
    description: "El sistema de AyudaMatch IA ha procesado e incorporado el balance de cuentas anuales de Al-Andalus Gourmet.",
    createdAt: "2026-06-02T16:45:00Z",
    priority: "Baja",
    category: "Documento procesado",
    read: true,
    companyName: "Al-Andalus Gourmet S.L."
  },
  {
    id: "alert-4",
    title: "Vencimiento próximo: Certificado Seguridad Social",
    description: "El certificado de estar al corriente con la Tesorería General caducará en 5 días hábiles.",
    createdAt: "2026-06-03T11:00:00Z",
    priority: "Alta",
    category: "Documento caducado",
    read: false,
    companyName: "MetalSur Málaga S.A."
  }
];

// Default AI Drafts
export const INITIAL_MOCK_DRAFTS: AIDraft[] = [
  {
    id: "draft-1",
    title: "Memoria Técnica - Proyecto Digitalización",
    category: "Digitalización",
    content: `Memoria Técnica - Proyecto Digitalización

1. Resumen Ejecutivo

El presente proyecto tiene como objetivo la implementación de un ecosistema digital avanzado para la optimización de procesos operativos en el sector industrial. Mediante la integración de soluciones de Big Data y Machine Learning, la compañía busca reducir sus costes operativos en un 25% anual.

2. Descripción de la Inversión

La inversión total estimada es de 450.000€, desglosados en adquisición de licencias de software especializado, infraestructura cloud y consultoría externa para la parametrización de algoritmos de predicción de demanda.

Sugerencia de IA:
"Este párrafo cumple con los criterios de la convocatoria de Digitalización Pyme 2024. Considera añadir métricas específicas sobre la reducción de huella de carbono para puntuar más alto."

3. Objetivos Estratégicos

Implementar un sistema de gestión en tiempo real que permita la toma de decisiones basada en datos empíricos provenientes de la automatización productiva de nuestros flujos de empaquetado y distribución regional.`,
    lastSaved: "Hoy, 10:24",
    progressPercent: 85,
    grantId: "grant-1",
    companyId: "sub-1"
  },
  {
    id: "draft-2",
    title: "Plan de Eficiencia Energética v2",
    category: "Sostenibilidad",
    content: `Plan de Eficiencia Energética v2

1. Descripción General del Taller Industrial

Estudio de necesidades técnicas para la implantación de una red fotovoltaica autoconsumo orientada a alimentar el mecanizado por CNC continuo en MetalSur Málaga S.A.

2. Objetivos de Sostenibilidad

Reducir las emisiones de Gases de Efecto Invernadero (GEI) de la planta en Sevilla Málaga mediante la instalación de 120 paneles solares fotovoltaicos capaces de abastecer la mitad del consumo en momentos pico.`,
    lastSaved: "Ayer, 16:45",
    progressPercent: 40,
    grantId: "grant-9",
    companyId: "sub-3"
  },
  {
    id: "draft-3",
    title: "Innovación en Logística Automatizada",
    category: "I+D",
    content: `Innovación en Logística Automatizada

Concepto preliminar de I+D para un almacén inteligente guiado por cobots automatizados en entorno andaluz.`,
    lastSaved: "12 Oct",
    progressPercent: 15,
    grantId: "grant-2",
    companyId: "sub-1"
  }
];
