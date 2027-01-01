// Translations for the website
const translations = {
    es: {
        tabGenerate: "1. Generar con IA",
        tabImport: "2. Importar",
        tabRun: "3. Ejecutar",
        tabData: "3. Datos en BC",
        tagDemo: "Datos de demo",
        prMore: "Ver el proyecto",
        certAll: "Ver todas las certificaciones",
        skillErp: "ERP y desarrollo",
        skillPP: "Power Platform",
        skillInt: "Integración y DevOps",
        skillM365: "Microsoft 365 y seguridad",
        rowAI: "Agentic AI, Copilot Studio, Copilot en Business Central, GitHub Copilot, Azure AI",
        navAI: "IA",
        chipAgents: "Agentes de IA",
        chipGenAI: "IA generativa",
        aiTitle: "IA aplicada al ERP",
        aiLead: "Llevo la IA a procesos reales de negocio, con Business Central como fuente de datos.",
        ai1Title: "Agentes con Copilot Studio en producción",
        ai1Text: "Agentes conectados a los procesos de la empresa con APIs REST, Power Automate y Dataverse, sobre Business Central, Power Platform y Azure, con CI/CD en Azure DevOps y GitHub.",
        ai2Title: "Copilot e IA dentro de Business Central",
        ai2Text: "Arquitectura de soluciones donde la IA trabaja sobre el ERP: funciones de Copilot, automatización de procesos y extensiones AL que la soportan.",
        ai3Title: "Desarrollo AL asistido por IA",
        ai3Text: "En mis proyectos Waypoint y Showroom, el asistente de programación lee el código de una extensión y genera la configuración o los datos de demo que se importan en Business Central.",
        aiCredsTitle: "Certificaciones de IA verificables",
        skillCatAI: "Inteligencia Artificial",
        prManual: 'Manual de uso',
        navProjects: 'Proyectos',
        prEyebrow: 'Open source',
        prTitle: 'Proyectos propios',
        prLead: 'Herramientas que construyo para quitarme trabajo repetitivo en proyectos de Business Central.',
        prSeeAll: 'Ver proyectos',
        prDownloadApp: 'Descargar .app',
        prMetaTitle: "Proyectos open source para Business Central | Castor Dafonte",
        prMetaDescription: "Waypoint (asistentes sin código), Showroom (datos de demo con IA) y Dojo (entrenamiento práctico): extensiones AL gratuitas para Business Central.",
        wpSub: 'Asistentes configurables para BC',
        djSub: 'Entrenamiento práctico para BC',
        djDesc: 'Aprende Business Central haciendo tareas reales: el Dojo comprueba el resultado en tus tablas y te da puntos y cinturones.',
        tagTraining: 'Formación',
        tabExercises: '1. Ejercicios',
        tabStatement: '2. Enunciado',
        tabCheck: '3. Comprobación',
        srSub: 'Generador de datos de demo para BC',
        wpDesc: 'Asistentes de configuración para Business Central sin código. Lo principal: tu asistente de IA lee el código de una extensión, escribe el asistente y lo importas en Business Central.',
        srDesc: 'Datos de demo para cualquier extensión de Business Central. Lo principal: tu asistente de IA lee el código, escribe datos con sentido para el negocio y los importas.',
        // Meta tags
        metaTitle: "Castor Dafonte · Software Architect en IA y Business Central",
        metaDescription: "Software Architect especializado en IA y Dynamics 365 Business Central: agentes con Copilot Studio, Power Platform y proyectos open source en AL.",

        // Navigation
        navHome: "Inicio",
        navAbout: "Sobre mí",
        navExperience: "Experiencia",
        navEducation: "Educación",
        navCertifications: "Certificaciones",
        navSkills: "Habilidades",
        navContact: "Contacto",

        // Hero Section
        heroTitle: "Castor Dafonte",
        heroSubtitle: "Software Architect en IA y Dynamics 365 Business Central",
        heroDescription: "Diseño agentes y soluciones de IA sobre el ERP: Copilot Studio, Business Central y Power Platform. Más de 8 años llevando soluciones Microsoft a producción.",
        heroButtonContact: "Contactar",

        // About Section
        aboutTitle: "Sobre mí",
        aboutText1: "Con una base sólida en tecnologías Microsoft y habiendo obtenido diversas certificaciones, como las de Azure, Power Platform y Dynamics 365, mi carrera profesional ha evolucionado de manera significativa.",
        aboutText2: "En ARBENTIA, llevo más de 8 años diseñando, integrando y desplegando soluciones empresariales con Dynamics 365 Business Central, Power Platform e IA. Combino arquitectura, desarrollo y automatización para modernizar procesos críticos de negocio.",
        aboutStatYears: "Años de experiencia",
        aboutStatCerts: "Certificaciones Microsoft",
        aboutStatPlatforms: "Plataformas Microsoft",

        // Experience Section
        experienceTitle: "Experiencia Laboral",
        experienceCompany: "ARBENTIA",
        // Role 1: Software Architect
        exp1Date: "Mar 2026<br>Presente",
        exp1Role: "Software Architect",
        exp1Description: "Arquitectura de soluciones empresariales con Business Central, Power Platform e IA, desde la modernización del ERP hasta el despliegue y la operación.",
        exp1Bullet1: "Migración de desarrollos C/AL a extensiones AL para Business Central",
        exp1Bullet2: "Diseño de APIs e integraciones REST para procesos empresariales de alto volumen",
        exp1Bullet3: "Automatización CI/CD en Azure DevOps y puesta en producción de agentes con Copilot Studio",
        // Role 2: Senior Consultant
        exp2Date: "Mar 2022<br>Feb 2026",
        exp2Role: "Senior Consultant",
        exp2Description: "Consultoría avanzada en Business Central y Microsoft Dynamics NAV, gestionando proyectos de implementación de principio a fin.",
        exp2Bullet1: "Gestión y liderazgo de proyectos de implementación ERP",
        exp2Bullet2: "Consultoría avanzada en Business Central y Dynamics NAV",
        exp2Bullet3: "Desarrollo de integraciones y soluciones personalizadas",
        // Role 3: Consultant
        exp3Date: "Jun 2018<br>Feb 2022",
        exp3Role: "Consultant",
        exp3Description: "Consultoría especializada en Microsoft Dynamics 365 y Microsoft Dynamics NAV, ayudando a empresas a implementar y optimizar sus sistemas ERP.",
        exp3Bullet1: "Implementación de Microsoft Dynamics 365 Business Central",
        exp3Bullet2: "Configuración y personalización de Microsoft Dynamics NAV",
        exp3Bullet3: "Desarrollo de soluciones con Power Platform",

        // Education Section
        educationTitle: "Educación",
        educationSchool: "CIFP A Carballeira - Marcos Valcárcel",
        educationDate: "2016 - 2018",
        educationDescription: "Formación en tecnologías de la información y desarrollo de software.",
        educationEnglishTitle: "Nivel de inglés",
        educationEnglishDate: "B2 | C1 en curso",

        // Certifications Section
        certificationsTitle: "Certificaciones Microsoft",
        certificationsSubtitle: "Haz clic en cada certificación para ver la verificación oficial de Microsoft Learn",
        certLevelAIBusiness: "IA y Copilot",
        certLevelExpert: "Experto",
        certLevelAssociate: "Asociado",
        certLevelFundamentals: "Fundamentos",
        certLevelOther: "Otras certificaciones",
        certVerifyLink: "Verificar certificación",
        certInfoLink: "Información del examen",

        // Certification Names
        certAIBusiness: "AI Business Professional",
        certTransformAIBC: "Transform AI with Business Central - Proficient",
        certAzureMigrate: "Azure: Migrate and Modernize - Proficient",
        certPPSolutionArchitect: "Power Platform Solution Architect Expert",
        certM365Admin: "Microsoft 365 Administrator Expert",
        certAITransformationLeader: "AI Transformation Leader",
        certAgenticAIArchitect: "Agentic AI Business Solutions Architect",
        certD365BC: "Dynamics 365 Business Central Functional Consultant Associate",
        certD365BCDev: "Dynamics 365 Business Central Developer Associate",
        certPPDeveloper: "Power Platform Developer Associate",
        certPPFunctional: "Power Platform Functional Consultant Associate",
        certPPAppMaker: "Power Platform App Maker Associate",
        certM365Teams: "Microsoft 365 Teams Administrator Associate",
        certAzureAI: "Azure AI Fundamentals",
        certAzureData: "Azure Data Fundamentals",
        certAzure: "Azure Fundamentals",
        certPPFund: "Power Platform Fundamentals",
        certD365Fund: "Dynamics 365 Fundamentals (ERP)",
        certSecurity: "Security, Compliance, and Identity Fundamentals",
        certMS100: "MS-100: Microsoft 365 Identity and Services",
        certMS101: "MS-101: Microsoft 365 Mobility and Security",
        certAppliedCanvasApps: "Applied Skills: Crear y gestionar aplicaciones canvas con Power Apps",
        certAppliedPowerAutomate: "Applied Skills: Crear y gestionar procesos automatizados con Power Automate",
        certAppliedAD: "Applied Skills: Administrar Active Directory Domain Services",
        certAppliedCopilotStudio: "Applied Skills: Crear agentes en Microsoft Copilot Studio",
        certAppliedGitHubCopilotDev: "Applied Skills: Acelerar el desarrollo de apps usando GitHub Copilot",
        certGitHubCopilot: "GitHub Copilot",
        certGitHubFoundations: "GitHub Foundations",

        // Certification Skills Measured
        skillsPPSolutionArchitect: "Solution envisioning • Architecture design • Solution implementation",
        skillsM365Admin: "Tenant-level implementation • Microsoft 365 workloads • Identity management",
        skillsD365BC: "Business Central setup • Financials • Sales & purchasing • Operations",
        skillsPPDeveloper: "Technical design • Power Apps improvements • User experience • Platform extension • Integrations",
        skillsPPFunctional: "Dataverse configuration • Power Apps creation • Logic & automation • Environment management",
        skillsPPAppMaker: "Canvas apps • Model-driven apps • Power Automate flows • Power Pages",
        skillsM365Teams: "Teams environment • Chat & channels • Meetings & calling • Monitoring & troubleshooting",
        skillsPowerBI: "Data preparation • Data modeling • Visualizations • Power BI management",
        skillsAzureAI: "AI workloads • Machine learning • Computer vision • NLP",
        skillsAzureData: "Data concepts • Relational & non-relational data • Data workloads",
        skillsAzure: "Cloud concepts • Azure services • Security • Compliance",
        skillsPPFund: "Power Platform value • Environment management • Power Apps • Power Automate • Power Pages",
        skillsD365Fund: "Dynamics 365 applications • Finance • Supply chain • Commerce",
        skillsSecurity: "Security concepts • Identity & access • Threat protection • Compliance",
        skillsM365Fund: "Cloud concepts • Microsoft 365 apps • Security & compliance • Pricing & licensing",
        skillsMS100: "Identity & services management • Microsoft 365 workloads configuration",
        skillsMS101: "Security management • Device management • Data protection",
        skillsAppliedCanvasApps: "Diseño de aplicaciones canvas • Desarrollo Power Apps • Gestión de apps",
        skillsAppliedPowerAutomate: "Automatización de flujos • Power Automate • Optimización de procesos",
        skillsAppliedAD: "Gestión Active Directory • Domain Services • Administración de usuarios y grupos",
        skillsAIBusiness: "Estrategia de IA • Soluciones IA para negocios • IA responsable • Herramientas de IA Microsoft",
        skillsTransformAIBC: "IA en Business Central • Funciones Copilot • Procesos empresariales con IA • Automatización inteligente",
        skillsAzureMigrate: "Migración Azure • Modernización cloud • Optimización de infraestructura • Servicios Azure",
        skillsAITransformationLeader: "Valor empresarial de la IA generativa • Estrategia de implementación y adopción • Aplicaciones y servicios de IA de Microsoft",
        skillsAgenticAIArchitect: "Planificación de soluciones empresariales con IA • Diseño de soluciones empresariales con IA • Despliegue de soluciones empresariales con IA",
        skillsAppliedCopilotStudio: "Copilot Studio • Agentes IA • IA conversacional • Automatización",
        skillsAppliedGitHubCopilotDev: "GitHub Copilot • Desarrollo asistido por IA • Aceleración de código • Productividad",
        skillsD365BCDev: "Desarrollo AL • Extensiones • Personalización Business Central • Integraciones",
        skillsGitHubCopilot: "Codificación asistida por IA • Generación de código • Productividad del desarrollador",
        skillsGitHubFoundations: "Fundamentos de Git • Colaboración en GitHub • Control de versiones",

        // Skills Section
        skillsTitle: "Habilidades Técnicas",
        skillCat1: "Microsoft Dynamics 365",
        skillCat2: "Microsoft Power Platform",
        skillCat3: "Microsoft 365 & Modern Work",
        skillCat4: "Seguridad & Identidad",
        skillCat5: "Desarrollo & Herramientas",
        skillCat6: "Consultoría",

        // Contact Section
        contactTitle: "Contacto",
        contactSubtitle: "¡Hablemos!",
        contactText: "Abierto a proyectos y oportunidades de IA aplicada al negocio, Business Central y Power Platform.",
        contactFormName: "Tu nombre",
        contactFormEmail: "Tu email",
        contactFormSubject: "Asunto",
        contactFormMessage: "Tu mensaje",
        contactFormButton: "Enviar Mensaje",

        // Footer
        footerCopyright: "© 2026 Castor Dafonte. Todos los derechos reservados.",

        // Nuevos textos (data-i18n)
        skipLink: "Saltar al contenido",
        heroEyebrow: "Software Architect en ARBENTIA · Vigo, España",
        heroTypingPrefix: "Diseño soluciones con",
        heroButtonCV: "Descargar CV",
        heroBadgeCerts: "27 certificaciones Microsoft",
        heroBadgeExpert: "3 certificaciones Expert",
        heroBadgeAI: "Agentic AI Architect",
        heroScroll: "Desplázate",
        aboutEyebrow: "Perfil",
        aboutHighlight1: "Arquitectura de soluciones ERP end-to-end",
        aboutHighlight2: "Integraciones REST y APIs de alto volumen",
        aboutHighlight3: "CI/CD en Azure DevOps y agentes con Copilot Studio",
        expEyebrow: "Trayectoria",
        certEyebrow: "Credenciales",
        skillsEyebrow: "Stack",
        eduEyebrow: "Formación",
        contactEyebrow: "Hablemos",
        contactEmailLabel: "Email",
        contactLocationLabel: "Ubicación",
        formLabelName: "Nombre",
        formLabelEmail: "Email",
        formLabelSubject: "Asunto",
        formLabelMessage: "Mensaje",
        formSending: "Enviando…",
        formSuccess: "✓ Mensaje enviado correctamente. ¡Gracias por contactar!",
        formError: "✗ Error al enviar el mensaje. Por favor, inténtalo de nuevo o escríbeme a castordafonte@outlook.es",
        footerTagline: "Software Architect en IA y Dynamics 365 Business Central",
        footerMade: "Hecho en Vigo con HTML, CSS y JavaScript"
    },
    en: {
        tabGenerate: "1. Generate with AI",
        tabImport: "2. Import",
        tabRun: "3. Run",
        tabData: "3. Data in BC",
        tagDemo: "Demo data",
        prMore: "View project",
        certAll: "View all certifications",
        skillErp: "ERP and development",
        skillPP: "Power Platform",
        skillInt: "Integration and DevOps",
        skillM365: "Microsoft 365 and security",
        rowAI: "Agentic AI, Copilot Studio, Copilot in Business Central, GitHub Copilot, Azure AI",
        navAI: "AI",
        chipAgents: "AI agents",
        chipGenAI: "Generative AI",
        aiTitle: "AI applied to ERP",
        aiLead: "I bring AI into real business processes, with Business Central as the source of truth.",
        ai1Title: "Copilot Studio agents in production",
        ai1Text: "Agents connected to company processes through REST APIs, Power Automate and Dataverse, on Business Central, Power Platform and Azure, with CI/CD on Azure DevOps and GitHub.",
        ai2Title: "Copilot and AI inside Business Central",
        ai2Text: "Solution architecture where AI works on the ERP: Copilot features, process automation and the AL extensions that support them.",
        ai3Title: "AI-assisted AL development",
        ai3Text: "In my Waypoint and Showroom projects, the coding assistant reads the source code of an extension and generates the setup or the demo data you import into Business Central.",
        aiCredsTitle: "Verifiable AI certifications",
        skillCatAI: "Artificial Intelligence",
        prManual: 'User guide',
        navProjects: 'Projects',
        prEyebrow: 'Open source',
        prTitle: 'My projects',
        prLead: 'Tools I build to get rid of repetitive work in Business Central projects.',
        prSeeAll: 'View projects',
        prDownloadApp: 'Download .app',
        prMetaTitle: "Open-source projects for Business Central | Castor Dafonte",
        prMetaDescription: "Waypoint (no-code wizards), Showroom (AI demo data) and Dojo (hands-on training): free AL extensions for Business Central.",
        wpSub: 'Configurable Wizard for BC',
        djSub: 'Hands-on Training for BC',
        djDesc: 'Learn Business Central by doing real tasks: the Dojo checks the result in your tables and awards points and belts.',
        tagTraining: 'Training',
        tabExercises: '1. Exercises',
        tabStatement: '2. Statement',
        tabCheck: '3. Check',
        srSub: 'Demo Data Generator for BC',
        wpDesc: 'No-code setup wizards for Business Central. At its core: your AI assistant reads the source code of an extension, writes the wizard and you import it into Business Central.',
        srDesc: 'Demo data for any Business Central extension. At its core: your AI assistant reads the source code, writes data that makes sense for the business and you import it.',
        // Meta tags
        metaTitle: "Castor Dafonte · AI & Business Central Software Architect",
        metaDescription: "AI and Dynamics 365 Business Central software architect: Copilot Studio agents, Power Platform and open-source AL projects.",

        // Navigation
        navHome: "Home",
        navAbout: "About",
        navExperience: "Experience",
        navEducation: "Education",
        navCertifications: "Certifications",
        navSkills: "Skills",
        navContact: "Contact",

        // Hero Section
        heroTitle: "Castor Dafonte",
        heroSubtitle: "AI and Dynamics 365 Business Central Software Architect",
        heroDescription: "I design AI agents and solutions on top of the ERP: Copilot Studio, Business Central and Power Platform. Over 8 years taking Microsoft solutions to production.",
        heroButtonContact: "Contact",

        // About Section
        aboutTitle: "About Me",
        aboutText1: "With a solid foundation in Microsoft technologies and having obtained various certifications, such as Azure, Power Platform and Dynamics 365, my professional career has evolved significantly.",
        aboutText2: "At ARBENTIA, I have spent over 8 years designing, integrating and deploying enterprise solutions with Dynamics 365 Business Central, Power Platform and AI. I combine architecture, development and automation to modernize critical business processes.",
        aboutStatYears: "Years of experience",
        aboutStatCerts: "Microsoft Certifications",
        aboutStatPlatforms: "Microsoft Platforms",

        // Experience Section
        experienceTitle: "Work Experience",
        experienceCompany: "ARBENTIA",
        // Role 1: Software Architect
        exp1Date: "Mar 2026<br>Present",
        exp1Role: "Software Architect",
        exp1Description: "Enterprise solution architecture with Business Central, Power Platform and AI, from ERP modernization through deployment and operations.",
        exp1Bullet1: "Migration of C/AL developments to AL extensions for Business Central",
        exp1Bullet2: "Design of APIs and REST integrations for high-volume business processes",
        exp1Bullet3: "CI/CD automation in Azure DevOps and production deployment of Copilot Studio agents",
        // Role 2: Senior Consultant
        exp2Date: "Mar 2022<br>Feb 2026",
        exp2Role: "Senior Consultant",
        exp2Description: "Technical lead for Business Central and Dynamics NAV projects end to end, from functional analysis with the business to production support.",
        exp2Bullet1: "Technical leadership of Business Central implementations and upgrades for insurance, healthcare and retail customers",
        exp2Bullet2: "AL extensions and REST integrations with corporate billing, CRM and BI systems",
        exp2Bullet3: "Management of multi-company production environments and deployment processes",
        // Role 3: Consultant
        exp3Date: "Jun 2018<br>Feb 2022",
        exp3Role: "Consultant",
        exp3Description: "Specialized consulting in Microsoft Dynamics 365 and Microsoft Dynamics NAV, helping companies implement and optimize their ERP systems.",
        exp3Bullet1: "Implementation and setup of Dynamics NAV and Business Central in multi-company projects",
        exp3Bullet2: "Custom C/AL and AL development: reports, workflows and functional changes",
        exp3Bullet3: "Process automation and dashboards with Power Platform and Power BI",

        // Education Section
        educationTitle: "Education",
        educationSchool: "CIFP A Carballeira - Marcos Valcárcel",
        educationDate: "2016 - 2018",
        educationDescription: "Training in information technology and software development.",
        educationEnglishTitle: "English level",
        educationEnglishDate: "B2 | C1 in progress",

        // Certifications Section
        certificationsTitle: "Microsoft Certifications",
        certificationsSubtitle: "Click on each certification to see the official Microsoft Learn verification",
        certLevelAIBusiness: "AI and Copilot",
        certLevelExpert: "Expert Level",
        certLevelAssociate: "Associate Level",
        certLevelFundamentals: "Fundamentals",
        certLevelOther: "Other Certifications",
        certOtherSubtitle: "Individual exams that are part of broader certifications",
        certVerifyLink: "Verify certification",
        certInfoLink: "Exam information",

        // Certification Names
        certAIBusiness: "AI Business Professional",
        certTransformAIBC: "Transform AI with Business Central - Proficient",
        certAzureMigrate: "Azure: Migrate and Modernize - Proficient",
        certPPSolutionArchitect: "Power Platform Solution Architect Expert",
        certM365Admin: "Microsoft 365 Administrator Expert",
        certAITransformationLeader: "AI Transformation Leader",
        certAgenticAIArchitect: "Agentic AI Business Solutions Architect",
        certD365BC: "Dynamics 365 Business Central Functional Consultant Associate",
        certD365BCDev: "Dynamics 365 Business Central Developer Associate",
        certPPDeveloper: "Power Platform Developer Associate",
        certPPFunctional: "Power Platform Functional Consultant Associate",
        certPPAppMaker: "Power Platform App Maker Associate",
        certM365Teams: "Microsoft 365 Teams Administrator Associate",
        certAzureAI: "Azure AI Fundamentals",
        certAzureData: "Azure Data Fundamentals",
        certAzure: "Azure Fundamentals",
        certPPFund: "Power Platform Fundamentals",
        certD365Fund: "Dynamics 365 Fundamentals (ERP)",
        certSecurity: "Security, Compliance, and Identity Fundamentals",
        certMS100: "MS-100: Microsoft 365 Identity and Services",
        certMS101: "MS-101: Microsoft 365 Mobility and Security",
        certAppliedCanvasApps: "Applied Skills: Create and Manage Canvas Apps with Power Apps",
        certAppliedPowerAutomate: "Applied Skills: Create and Manage Automated Processes with Power Automate",
        certAppliedAD: "Applied Skills: Administer Active Directory Domain Services",
        certAppliedCopilotStudio: "Applied Skills: Create agents in Microsoft Copilot Studio",
        certAppliedGitHubCopilotDev: "Applied Skills: Accelerate app development by using GitHub Copilot",
        certGitHubCopilot: "GitHub Copilot",
        certGitHubFoundations: "GitHub Foundations",

        // Certification Skills Measured
        skillsPPSolutionArchitect: "Solution envisioning • Architecture design • Solution implementation",
        skillsM365Admin: "Tenant-level implementation • Microsoft 365 workloads • Identity management",
        skillsD365BC: "Business Central setup • Financials • Sales & purchasing • Operations",
        skillsD365BCDev: "AL development • Extensions • Business Central customization • Integrations",
        skillsPPDeveloper: "Technical design • Power Apps improvements • User experience • Platform extension • Integrations",
        skillsPPFunctional: "Dataverse configuration • Power Apps creation • Logic & automation • Environment management",
        skillsPPAppMaker: "Canvas apps • Model-driven apps • Power Automate flows • Power Pages",
        skillsM365Teams: "Teams environment • Chat & channels • Meetings & calling • Monitoring & troubleshooting",
        skillsPowerBI: "Data preparation • Data modeling • Visualizations • Power BI management",
        skillsAzureAI: "AI workloads • Machine learning • Computer vision • NLP",
        skillsAzureData: "Data concepts • Relational & non-relational data • Data workloads",
        skillsAzure: "Cloud concepts • Azure services • Security • Compliance",
        skillsPPFund: "Power Platform value • Environment management • Power Apps • Power Automate • Power Pages",
        skillsD365Fund: "Dynamics 365 applications • Finance • Supply chain • Commerce",
        skillsSecurity: "Security concepts • Identity & access • Threat protection • Compliance",
        skillsM365Fund: "Cloud concepts • Microsoft 365 apps • Security & compliance • Pricing & licensing",
        skillsMS100: "Identity & services management • Microsoft 365 workloads configuration",
        skillsMS101: "Security management • Device management • Data protection",
        skillsAppliedCanvasApps: "Canvas apps design • Power Apps development • App management",
        skillsAppliedPowerAutomate: "Workflow automation • Power Automate flows • Process optimization",
        skillsAppliedAD: "Active Directory management • Domain Services • User & group administration",
        skillsAIBusiness: "AI strategy • AI solutions for business • Responsible AI • Microsoft AI tools",
        skillsTransformAIBC: "AI in Business Central • Copilot features • AI-driven business processes • Intelligent automation",
        skillsAzureMigrate: "Azure migration • Cloud modernization • Infrastructure optimization • Azure services",
        skillsAITransformationLeader: "Business value of generative AI • Implementation and adoption strategy • Microsoft AI apps and services",
        skillsAgenticAIArchitect: "Plan AI-powered business solutions • Design AI-powered business solutions • Deploy AI-powered business solutions",
        skillsAppliedCopilotStudio: "Copilot Studio • AI agents • Conversational AI • Automation",
        skillsAppliedGitHubCopilotDev: "GitHub Copilot • AI-assisted development • Code acceleration • Productivity",
        skillsGitHubCopilot: "AI-assisted coding • Code generation • Developer productivity",
        skillsGitHubFoundations: "Git fundamentals • GitHub collaboration • Version control",

        // Skills Section
        skillsTitle: "Technical Skills",
        skillCat1: "Microsoft Dynamics 365",
        skillCat2: "Microsoft Power Platform",
        skillCat3: "Microsoft 365 & Modern Work",
        skillCat4: "Security & Identity",
        skillCat5: "Development & Tools",
        skillCat6: "Consulting",

        // Contact Section
        contactTitle: "Contact",
        contactSubtitle: "Let's Talk!",
        contactText: "Open to projects and opportunities in applied AI, Business Central and Power Platform.",
        contactFormName: "Your name",
        contactFormEmail: "Your email",
        contactFormSubject: "Subject",
        contactFormMessage: "Your message",
        contactFormButton: "Send Message",

        // Footer
        footerCopyright: "© 2026 Castor Dafonte. All rights reserved.",

        // New texts (data-i18n)
        skipLink: "Skip to content",
        heroEyebrow: "Software Architect at ARBENTIA · Vigo, Spain",
        heroTypingPrefix: "I design solutions with",
        heroButtonCV: "Download CV",
        heroBadgeCerts: "27 Microsoft certifications",
        heroBadgeExpert: "3 Expert certifications",
        heroBadgeAI: "Agentic AI Architect",
        heroScroll: "Scroll",
        aboutEyebrow: "Profile",
        aboutHighlight1: "End-to-end ERP solution architecture",
        aboutHighlight2: "REST integrations and high-volume APIs",
        aboutHighlight3: "CI/CD on Azure DevOps and agents with Copilot Studio",
        expEyebrow: "Career",
        certEyebrow: "Credentials",
        skillsEyebrow: "Stack",
        eduEyebrow: "Training",
        contactEyebrow: "Let's talk",
        contactEmailLabel: "Email",
        contactLocationLabel: "Location",
        formLabelName: "Name",
        formLabelEmail: "Email",
        formLabelSubject: "Subject",
        formLabelMessage: "Message",
        formSending: "Sending…",
        formSuccess: "✓ Message sent successfully. Thanks for reaching out!",
        formError: "✗ Error sending the message. Please try again or email me at castordafonte@outlook.es",
        footerTagline: "AI and Dynamics 365 Business Central Software Architect",
        footerMade: "Made in Vigo with HTML, CSS and JavaScript"
    }
};

// Cada idioma tiene su propia URL: las páginas /en/ se generan con tools/build.js
let currentLang = document.documentElement.lang === 'en' ? 'en' : 'es';

function alternateUrl(lang) {
    const link = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
    if (!link) return null;
    // Ruta relativa al dominio actual para que funcione también en local
    return new URL(link.href).pathname + window.location.hash;
}

function switchLanguage(lang) {
    const url = alternateUrl(lang);
    if (lang !== currentLang && url) window.location.assign(url);
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });
}

function updatePageContent() {
    const t = translations[currentLang];

    // Navigation (por destino, para no depender del orden de los enlaces)
    const navByHref = {
        '#sobre-mi': t.navAbout,
        '#experiencia': t.navExperience,
        '#educacion': t.navEducation,
        '#certificaciones': t.navCertifications,
        '#habilidades': t.navSkills,
        '#contacto': t.navContact
    };
    document.querySelectorAll('.nav-link').forEach(link => {
        const label = navByHref[link.getAttribute('href')];
        if (label) link.textContent = label;
    });

    // Textos genéricos marcados con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = t[el.dataset.i18n];
        if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('a[data-manual]').forEach(link => {
        link.href = `manual-${link.dataset.manual}${currentLang === 'en' ? '-en' : ''}.html`;
    });

    // Las capturas van en el idioma de la página
    if (currentLang === 'en') {
        document.querySelectorAll('.showcase-shot').forEach(img => { img.src = img.getAttribute('src').replace('/es/', '/'); });
        document.querySelectorAll('.shot-tab').forEach(tab => { tab.dataset.src = tab.dataset.src.replace('/es/', '/'); });
    }

    // El resto son textos propios de la portada
    if (document.body.dataset.page) return; // proyectos y páginas de proyecto

    // Hero
    document.querySelector('.hero-title').textContent = t.heroTitle;
    document.querySelector('.hero-subtitle').textContent = t.heroSubtitle;
    document.querySelector('.hero-description').textContent = t.heroDescription;
    document.querySelector('.hero-buttons .btn-primary').textContent = t.heroButtonContact;
    document.querySelectorAll('.btn-cv').forEach(link => {
        link.href = currentLang === 'en' ? 'assets/cv/Castor_Dafonte_CV_EN.pdf' : 'assets/cv/Castor_Dafonte_CV.pdf';
        link.setAttribute('hreflang', currentLang);
    });

    // About
    document.querySelector('#sobre-mi .section-title').textContent = t.aboutTitle;
    const aboutTexts = document.querySelectorAll('#sobre-mi .about-text p');
    aboutTexts[0].textContent = t.aboutText1;
    aboutTexts[1].textContent = t.aboutText2;
    // Experience
    document.querySelector('#experiencia .section-title').textContent = t.experienceTitle;
    const timelineItems = document.querySelectorAll('.timeline-item');
    const expRoles = [
        { date: t.exp1Date, role: t.exp1Role, desc: t.exp1Description, bullets: [t.exp1Bullet1, t.exp1Bullet2, t.exp1Bullet3] },
        { date: t.exp2Date, role: t.exp2Role, desc: t.exp2Description, bullets: [t.exp2Bullet1, t.exp2Bullet2, t.exp2Bullet3] },
        { date: t.exp3Date, role: t.exp3Role, desc: t.exp3Description, bullets: [t.exp3Bullet1, t.exp3Bullet2, t.exp3Bullet3] }
    ];
    timelineItems.forEach((item, i) => {
        if (expRoles[i]) {
            item.querySelector('.timeline-date').innerHTML = expRoles[i].date;
            item.querySelector('.timeline-content h3').textContent = expRoles[i].role;
            item.querySelector('.timeline-content h4').textContent = t.experienceCompany;
            item.querySelector('.timeline-content p').textContent = expRoles[i].desc;
            const bullets = item.querySelectorAll('.timeline-content ul li');
            expRoles[i].bullets.forEach((b, j) => { if (bullets[j]) bullets[j].textContent = b; });
        }
    });

    // Education
    document.querySelector('#educacion .section-title').textContent = t.educationTitle;
    const educationItems = document.querySelectorAll('.education-item');
    // First education item (CIFP A Carballeira)
    if (educationItems[0]) {
        const firstH3 = educationItems[0].querySelector('h3');
        if (firstH3 && !firstH3.classList.contains('education-english-title')) {
            firstH3.textContent = t.educationSchool;
        }
        const firstDate = educationItems[0].querySelector('.education-date');
        if (firstDate) firstDate.textContent = t.educationDate;
        const firstDegree = educationItems[0].querySelector('.education-degree');
        if (firstDegree && !firstDegree.classList.contains('education-english-studying')) {
            firstDegree.textContent = t.educationDescription;
        }
    }
    // Second education item (English level)
    if (educationItems[1]) {
        const englishTitle = educationItems[1].querySelector('.education-english-title');
        if (englishTitle) englishTitle.textContent = t.educationEnglishTitle;
        const englishDate = educationItems[1].querySelector('.education-date');
        if (englishDate) englishDate.textContent = t.educationEnglishDate;
    }


    // Certifications
    document.querySelector('#certificaciones .section-title').textContent = t.certificationsTitle;
    document.querySelector('#certificaciones > .container > p').textContent = t.certificationsSubtitle;
    // Solo se sustituye el nodo de texto para conservar el contador de certificaciones
    const setTextNode = (el, text) => {
        const node = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE);
        if (node) node.textContent = text;
        else el.prepend(document.createTextNode(text));
    };
    const certLevelKeys = ['certLevelExpert', 'certLevelAIBusiness', 'certLevelAssociate', 'certLevelFundamentals', 'certLevelOther'];
    document.querySelectorAll('.cert-level-title').forEach((el, i) => setTextNode(el, t[certLevelKeys[i]]));

    // Certification cards (orden del HTML: Expert, AI Expert, Associate, Fundamentals, Otras)
    const certKeys = [
        'PPSolutionArchitect', 'M365Admin', 'AgenticAIArchitect',
        'AIBusiness', 'TransformAIBC', 'AITransformationLeader', 'AppliedCopilotStudio', 'AppliedGitHubCopilotDev', 'GitHubCopilot',
        'D365BC', 'D365BCDev', 'PPDeveloper', 'PPFunctional', 'PPAppMaker', 'M365Teams',
        'AzureAI', 'AzureData', 'Azure', 'PPFund', 'D365Fund', 'Security',
        'AzureMigrate', 'GitHubFoundations', 'MS100', 'MS101', 'AppliedCanvasApps', 'AppliedPowerAutomate', 'AppliedAD'
    ];
    const certCards = document.querySelectorAll('.cert-card h4');
    const certSkills = document.querySelectorAll('.cert-skills');
    certKeys.forEach((key, i) => {
        if (certCards[i]) certCards[i].textContent = t['cert' + key];
        if (certSkills[i]) certSkills[i].textContent = t['skills' + key];
    });

    // Certification links - Todos usan el mismo estilo ahora
    document.querySelectorAll('.cert-verify-link').forEach((link) => {
        link.innerHTML = `<i class="fas fa-external-link-alt"></i> ${t.certVerifyLink}`;
    });

    // Other certifications subtitle
    const certSection = document.querySelector('#certificaciones .container');
    const allParagraphs = certSection.querySelectorAll('p[style*="text-align: center"]');
    if (allParagraphs.length >= 2) {
        allParagraphs[1].textContent = t.certOtherSubtitle;
    }

    // Contact
    document.querySelector('#contacto .section-title').textContent = t.contactTitle;
    document.querySelector('.contact-info h3').textContent = t.contactSubtitle;
    document.querySelector('.contact-info p').textContent = t.contactText;

    // Contact form placeholders (EmailJS field names)
    const nameInput = document.querySelector('input[name="from_name"]');
    const emailInput = document.querySelector('input[name="reply_to"]');
    const subjectInput = document.querySelector('input[name="subject"]');
    const messageInput = document.querySelector('textarea[name="message"]');
    const submitBtn = document.querySelector('.contact-form button');

    if (nameInput) nameInput.placeholder = t.contactFormName;
    if (emailInput) emailInput.placeholder = t.contactFormEmail;
    if (subjectInput) subjectInput.placeholder = t.contactFormSubject;
    if (messageInput) messageInput.placeholder = t.contactFormMessage;
    if (submitBtn) submitBtn.textContent = t.contactFormButton;

    // Footer
    document.querySelector('.footer p').textContent = t.footerCopyright;
}

// Enlaces antiguos con ?lang=en
document.addEventListener('DOMContentLoaded', function () {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'en' && currentLang !== 'en') switchLanguage('en');
});
