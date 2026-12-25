// Tout le texte du site est ici, en français et en anglais.
export type Lang = "fr" | "en";
export type T = { fr: string; en: string };
const t = (fr: string, en: string): T => ({ fr, en });

export const contact = {
  email: "benothmenrihem10@gmail.com",
  phone: "+216 20 340 646",
  linkedin: "https://www.linkedin.com/in/rihem-ben-othmen",
  github: "https://github.com/Rihem10",
};

export const nav: { id: string; label: T }[] = [
  { id: "a-propos", label: t("À propos", "About") },
  { id: "principe", label: t("Principe", "Principle") },
  { id: "competences", label: t("Compétences", "Skills") },
  { id: "methode", label: t("Méthode", "Method") },
  { id: "experiences", label: t("Expériences", "Experience") },
  { id: "projets", label: t("Projets", "Projects") },
  { id: "formation", label: t("Formation", "Education") },
  { id: "engagement", label: t("Engagement", "Clubs") },
  { id: "contact", label: t("Contact", "Contact") },
];

export const ui = {
  role: t("Génie industriel", "Industrial engineering"),
  menu: t("Menu", "Menu"),
  openAll: t("Tout déplier", "Expand all"),
  closeAll: t("Tout replier", "Collapse all"),
  pause: t("Mettre l’animation en pause", "Pause the animation"),
  play: t("Relancer l’animation", "Restart the animation"),
  online: t("En ligne", "Online"),
  openCase: t("Ouvrir le dossier", "Open the case"),
  closeCase: t("Fermer le dossier", "Close the case"),
  detail: t("Voir le détail", "See details"),
  top: t("Retour en haut", "Back to top"),
};

export const hero = {
  title: [t("Relier l’information.", "Connect the information."), t("Faire avancer les flux.", "Keep things flowing.")],
  text: t(
    "Élève ingénieure en génie industriel à l’ENIB, je relie ERP, supply chain et données pour que chaque maillon avance au bon moment.",
    "Industrial engineering student at ENIB, I connect ERP, supply chain and data so that every link moves at the right time.",
  ),
  work: t("Voir les réalisations", "See my work"),
  method: t("Ma méthode", "My method"),
  cv: t("CV PDF", "Résumé PDF"),
  alt: t("Portrait de Rihem Ben Othmen", "Portrait of Rihem Ben Othmen"),
  stats: [
    { n: "2", label: t("stages en industrie", "industry internships") },
    { n: "2", label: t("projets en ligne", "projects online") },
    { n: "4", label: t("langues", "languages") },
  ],
};

export const principle = {
  title: t("Bien coordonner vaut mieux que tout contrôler", "Good coordination beats total control"),
  text: t(
    "Dans une nuée d’étourneaux, personne ne commande. Chaque oiseau s’accorde avec ses voisins, et le groupe entier change de direction. C’est ma façon d’aborder un flux : relier, partager l’information, ajuster.",
    "In a murmuration of starlings, nobody gives orders. Each bird adjusts to its neighbours, and the whole group changes direction. That is how I approach a flow: connect, share information, adjust.",
  ),
  meter: t("de coordination entre voisins", "coordination between neighbours"),
  cut: t("Couper l’information", "Cut the information"),
  restore: t("Rétablir l’information", "Restore the information"),
  how: t("Le lien avec un ERP", "The link with an ERP"),
  steps: [
    { h: t("Relier", "Connect"), p: t("Chaque oiseau suit ses sept voisins les plus proches. Dans l’entreprise, achats, stock, production et ventes lisent la même donnée.", "Each bird follows its seven nearest neighbours. In a company, purchasing, stock, production and sales read the same data.") },
    { h: t("Partager", "Share"), p: t("Coupez l’information : chacun continue de voler, mais l’ensemble se défait. C’est ce qui arrive quand chaque service tient son propre fichier.", "Cut the information: everyone keeps flying, but the group falls apart. That is what happens when each department keeps its own file.") },
    { h: t("Ajuster", "Adjust"), p: t("Rétablissez-la : la nuée se reforme sans chef. Un bon flux corrige ses écarts avant qu’ils ne grandissent.", "Restore it: the flock forms again with no leader. A good flow corrects its gaps before they grow.") },
  ],
};

export const scenes = {
  nodes: [t("Achats", "Purchasing"), t("Stocks", "Stock"), t("Production", "Production"), t("Ventes", "Sales"), t("Données", "Data")],
  site: t("Site", "Site"),
  system: t("Système", "System"),
};

export const method = {
  title: t("Méthode de travail", "How I work"),
  intro: t("Cinq étapes, du terrain jusqu’à une équipe autonome.", "Five steps, from the shop floor to a self-sufficient team."),
  steps: [
    { h: t("Observer", "Observe"), p: t("Écouter les équipes et décrire l’existant, avant de proposer quoi que ce soit.", "Listen to the teams and describe the current process before proposing anything.") },
    { h: t("Cartographier", "Map"), p: t("Tracer les flux et les données, puis repérer les points de blocage.", "Trace flows and data, then locate the bottlenecks.") },
    { h: t("Concevoir", "Design"), p: t("Écrire les règles de gestion, le mapping et la solution cible.", "Write the business rules, the mapping and the target solution.") },
    { h: t("Tester", "Test"), p: t("Dérouler les scénarios de recette et noter clairement les limites.", "Run the acceptance scenarios and state the limits clearly.") },
    { h: t("Transmettre", "Hand over"), p: t("Documenter pour que l’équipe puisse continuer sans moi.", "Document so the team can carry on without me.") },
  ],
};

export const experience = {
  title: t("Expériences", "Experience"),
  intro: t("Deux stages, de l’aéronautique au pharmaceutique.", "Two internships, from aerospace to pharmaceuticals."),
  items: [
    {
      name: "Safran Seats Tunisie",
      role: t("Stagiaire ingénieure", "Engineering intern"),
      date: t("Juin à août 2026", "June to August 2026"),
      problem: t(
        "Des pièces composites aéronautiques s’endommagent pendant leur transport entre deux sites industriels.",
        "Composite aircraft parts get damaged while travelling between two industrial sites.",
      ),
      points: [
        t("Recherche des causes racines avec un diagramme d’Ishikawa et une analyse des flux.", "Root cause analysis with an Ishikawa diagram and a flow analysis."),
        t("Contribution à la standardisation des instructions d’emballage et des modes opératoires.", "Contribution to standard packaging instructions and operating procedures."),
        t("Évaluation de scénarios d’amélioration.", "Evaluation of improvement scenarios."),
      ],
      result: t(
        "Réduction potentielle visée : 45 % du temps moyen d’emballage et 40 % des coûts journaliers d’emballage.",
        "Potential reduction targeted: 45% of average packaging time and 40% of daily packaging costs.",
      ),
      tags: ["Ishikawa", "Standardisation"],
    },
    {
      name: "Laboratoires MédiS",
      role: t("Stage d’initiation", "Introductory internship"),
      date: t("Juin à juillet 2025", "June to July 2025"),
      problem: t(
        "Comprendre comment une production pharmaceutique reste maîtrisée en environnement stérile.",
        "Understand how pharmaceutical production stays under control in a sterile environment.",
      ),
      points: [
        t("Analyse des processus de production et observation des flux.", "Analysis of production processes and observation of flows."),
        t("Étude des systèmes de contrôle qualité.", "Study of quality control systems."),
      ],
      result: t(
        "Une première lecture des exigences liées aux Bonnes Pratiques de Fabrication (BPF).",
        "A first reading of the requirements of Good Manufacturing Practice (GMP).",
      ),
      tags: ["BPF / GMP"],
    },
  ],
  labels: { problem: t("Problème", "Problem"), did: t("Ce que j’ai fait", "What I did"), result: t("Résultat", "Outcome") },
};

export const projects = {
  title: t("Projets", "Projects"),
  intro: t(
    "Deux simulateurs à ouvrir et à manipuler dans le navigateur. Entreprises fictives, données simulées, aucune connexion à un vrai système SAP.",
    "Two simulators you can open and use in the browser. Fictional companies, simulated data, no connection to a real SAP system.",
  ),
  labels: { problem: t("Problème", "Problem"), built: t("Solution", "Solution"), limits: t("Ce qui est simulé", "What is simulated"), demo: t("Ouvrir la démo", "Open the demo"), code: t("Code sur GitHub", "Code on GitHub") },
  items: [
    {
      id: "projet-edi",
      art: "edi" as const,
      name: t("Flux EDI entre deux ERP", "EDI flow between two ERPs"),
      sub: t("Commandes ORDERS et confirmations ORDRSP entre deux sociétés d’un même groupe", "ORDERS and ORDRSP confirmations between two companies of one group"),
      n: "20",
      nl: t("scénarios de test réussis", "test scenarios passed"),
      tags: ["SAP MM / SD", "EDI", "Python"],
      problem: t("Deux ERP indépendants doivent échanger commandes et confirmations sans ressaisie ni doublon.", "Two independent ERPs must exchange orders and confirmations with no retyping and no duplicates."),
      built: t("Un simulateur qui contrôle le stock, gère les reliquats, bloque les doublons et permet de retraiter une erreur depuis un moniteur.", "A simulator that checks stock, handles backorders, blocks duplicates and lets you reprocess an error from a monitor."),
      limits: t("Les deux systèmes sont des bases SQLite. Les messages imitent la structure des IDocs ORDERS05, sans passer par SAP.", "Both systems are SQLite databases. Messages imitate the ORDERS05 IDoc structure without going through SAP."),
      stack: "Python, SQLite, XML, JavaScript",
      img: "/projet-edi.webp",
      alt: t("Accueil du simulateur EDI", "EDI simulator home screen"),
      demo: "https://rihem10.github.io/industrial-erp-edi-integration/",
      code: "https://github.com/Rihem10/industrial-erp-edi-integration",
    },
    {
      id: "projet-maintenance",
      art: "pm" as const,
      name: t("Cockpit de maintenance", "Maintenance cockpit"),
      sub: t("Préventif en retard, pannes et coûts d’un parc de douze équipements", "Overdue preventive work, failures and costs for twelve machines"),
      n: "12",
      nl: t("indicateurs suivis", "indicators tracked"),
      tags: ["SAP PM / EAM", "KPI", "SQL"],
      problem: t("Un responsable maintenance doit savoir chaque matin quelle machine traiter en premier, et pourquoi.", "Every morning a maintenance manager needs to know which machine comes first, and why."),
      built: t("Un cockpit avec alertes expliquées, MTBF, MTTR, coûts, fiche par équipement et démo guidée.", "A cockpit with explained alerts, MTBF, MTTR, costs, a sheet per machine and a guided demo."),
      limits: t("Douze mois de données générées pour une entreprise fictive de deux sites. Les vues SQL s’inspirent de la logique SAP PM.", "Twelve months of generated data for a fictional company with two sites. The SQL views follow SAP PM logic."),
      stack: "Python, pandas, SQL, JavaScript",
      img: "/projet-maintenance.webp",
      alt: t("Synthèse du cockpit de maintenance", "Maintenance cockpit overview"),
      demo: "https://rihem10.github.io/sap-pm-maintenance-portfolio/dashboard/cockpit.html#guide",
      code: "https://github.com/Rihem10/sap-pm-maintenance-portfolio",
    },
  ],
};

export const skills = {
  title: t("Compétences", "Skills"),
  intro: t("Le détail indique où chaque compétence a servi.", "The details show where each skill was used."),
  groups: [
    {
      h: t("Supply chain", "Supply chain"),
      items: [t("Gestion des stocks", "Inventory management"), t("MRP", "MRP"), t("S&OP", "S&OP"), t("Optimisation des flux logistiques", "Logistics flow optimisation"), t("Reporting KPI", "KPI reporting"), t("CPLEX", "CPLEX")],
      detail: t("Analyse des flux chez Safran Seats, contrôle du stock et reliquats dans le projet EDI.", "Flow analysis at Safran Seats, stock check and backorders in the EDI project."),
    },
    {
      h: t("Lean et qualité", "Lean and quality"),
      items: [t("VSM", "VSM"), t("5S et Kaizen", "5S and Kaizen"), t("PDCA et 8D", "PDCA and 8D"), t("AMDEC", "FMEA"), t("SPC", "SPC"), t("Lean Six Sigma (Yellow Belt)", "Lean Six Sigma (Yellow Belt)")],
      detail: t("Ishikawa et standardisation chez Safran Seats, contrôle qualité chez MédiS.", "Ishikawa and standard work at Safran Seats, quality control at MédiS."),
    },
    {
      h: t("Outils", "Tools"),
      items: [t("Excel avancé", "Advanced Excel"), t("Power BI", "Power BI"), t("Python", "Python"), t("MySQL", "MySQL"), t("Minitab", "Minitab"), t("MS Project", "MS Project"), t("SharePoint", "SharePoint"), t("SAP MM, SD, PM (notions)", "SAP MM, SD, PM (basics)")],
      detail: t("Tableau de bord Power BI à l’Atelier Industrie 4.0, Python et SQL dans les deux projets en ligne.", "Power BI dashboard at the Industry 4.0 workshop, Python and SQL in both online projects."),
    },
  ],
  langTitle: t("Langues", "Languages"),
  langs: [
    [t("Arabe", "Arabic"), t("Langue maternelle", "Native")],
    [t("Français", "French"), t("Courant", "Fluent")],
    [t("Anglais", "English"), t("C1", "C1")],
    [t("Allemand", "German"), t("B2", "B2")],
  ] as [T, T][],
};

export const education = {
  title: t("Formation", "Education"),
  items: [
    { h: t("Cycle ingénieur en génie industriel", "Industrial engineering degree"), s: t("École Nationale d’Ingénieurs de Bizerte (ENIB)", "École Nationale d’Ingénieurs de Bizerte (ENIB)"), p: t("Dernière année", "Final year") },
    { h: t("Cycle préparatoire MPSI", "Preparatory classes (MPSI)"), s: t("Institut Préparatoire aux Études d’Ingénieurs d’El Manar (IPEIEM)", "Institut Préparatoire aux Études d’Ingénieurs d’El Manar (IPEIEM)"), p: t("Mathématiques et physique", "Mathematics and physics") },
    { h: t("Baccalauréat en sciences expérimentales", "Baccalaureate in experimental sciences"), s: t("Lycée secondaire Bouargoub, Nabeul", "Lycée secondaire Bouargoub, Nabeul"), p: t("Mention Très Bien", "Highest honours (Mention Très Bien)") },
  ],
  works: t("Travaux académiques", "Coursework projects"),
  work: [
    { h: t("Atelier Industrie 4.0, ENIB", "Industry 4.0 workshop, ENIB"), p: t("Simulation de flux de production sous DELMIA, puis tableau de bord Power BI pour suivre la performance et repérer les pistes d’amélioration.", "Production flow simulation in DELMIA, then a Power BI dashboard to track performance and find improvements.") },
    { h: t("IoT et gestion des stocks industriels", "IoT and industrial stock management"), p: t("Étude de l’apport de l’IoT pour voir les stocks et suivre les flux en temps réel.", "Study of how IoT improves stock visibility and real-time flow tracking.") },
  ],
  certs: t("Certifications", "Certifications"),
  verify: t("Voir le certificat", "View certificate"),
  cert: [
    { h: "SAP S/4HANA Sourcing and Procurement", by: t("SAP Learning, niveau débutant", "SAP Learning, beginner level"), href: "/certificat-1.pdf" },
    { h: "Six Sigma Yellow Belt", by: t("Lean Six Sigma", "Lean Six Sigma"), href: "/certificat-2.pdf" },
    { h: "Azure AI Fundamentals", by: t("Intelligence artificielle", "Artificial intelligence") },
    { h: "AI for Beginners", by: t("Intelligence artificielle", "Artificial intelligence") },
  ] as { h: string; by: T; href?: string }[],
};

export const about = {
  title: t("À propos", "About me"),
  lead: t(
    "Élève ingénieure en génie industriel à l’ENIB, passée par Safran Seats, je m’intéresse à la performance de la supply chain et à l’optimisation des processus industriels.",
    "Industrial engineering student at ENIB with an internship at Safran Seats, I focus on supply chain performance and industrial process improvement.",
  ),
  quote: t("Partir du terrain, mesurer, puis standardiser ce qui fonctionne.", "Start from the shop floor, measure, then standardise what works."),
  text: t(
    "Je veux contribuer à digitaliser le pilotage des approvisionnements, à optimiser les stocks et à améliorer la performance opérationnelle.",
    "I want to help digitalise supply management, optimise stock and improve operational performance.",
  ),
  more: t("Mes trois terrains", "My three fields"),
  fields: [
    { h: t("Flux", "Flows"), p: t("Stocks, approvisionnements, planification et logistique entre sites.", "Stock, supply, planning and logistics between sites.") },
    { h: t("Données", "Data"), p: t("Indicateurs, Power BI, Python et SQL pour décider sur des faits.", "Indicators, Power BI, Python and SQL to decide on facts.") },
    { h: t("ERP", "ERP"), p: t("Logique SAP MM, SD et PM, travaillée dans des projets simulés.", "SAP MM, SD and PM logic, practised in simulated projects.") },
  ],
};

export const clubs = {
  title: t("Vie associative", "Student clubs"),
  items: [
    { h: t("Présidente", "President"), s: t("Club Génie Industriel, ENIB", "Industrial Engineering Club, ENIB") },
    { h: t("Chargée des ressources humaines", "Human resources officer"), s: t("Club Microsoft, ENIB", "Microsoft Club, ENIB") },
    { h: t("Trésorière", "Treasurer"), s: t("Club Astro, ENIT", "Astro Club, ENIT") },
  ],
};

export const contactText = {
  title: t("Je recherche un stage de fin d’études de 4 à 6 mois en supply chain, ERP et données.", "I am looking for a 4 to 6 month final-year internship in supply chain, ERP and data."),
  phone: t("Téléphone", "Phone"),
  city: t("Ville", "City"),
  cityV: t("Nabeul, Tunisie", "Nabeul, Tunisia"),
  cv: t("Télécharger le CV en PDF", "Download my résumé (PDF)"),
};
