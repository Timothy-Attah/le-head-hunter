export type Lang = "en" | "fr";
export type PageKey =
  | "home"
  | "about"
  | "mining"
  | "manufacturing"
  | "heavy"
  | "clients"
  | "candidates"
  | "career"
  | "contact";
export type SectorKey = "mining" | "manufacturing" | "heavy";

export function isLang(value: string): value is Lang {
  return value === "en" || value === "fr";
}

export function pagePath(lang: Lang, page: PageKey) {
  const slug: Record<PageKey, string> = {
    home: "",
    about: "about",
    mining: "mining",
    manufacturing: "manufacturing",
    heavy: "heavy-industry",
    clients: "for-clients",
    candidates: "for-candidates",
    career: "career-services",
    contact: "contact",
  };
  const piece = slug[page];
  return piece ? `/${lang}/${piece}` : `/${lang}`;
}

export function swapLocale(pathname: string, lang: Lang) {
  if (/^\/(en|fr)(?=\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${lang}`);
  }
  return `/${lang}`;
}

type Step = { title: string; body: string };
type Point = { title: string; body: string };

export type SectorCopy = {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  lede: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  rolesTitle: string;
  roles: string[];
  expertiseTitle: string;
  points: Point[];
  processTitle: string;
  steps: Step[];
  ctaTitle: string;
  ctaBody: string;
};

const processEn: Step[] = [
  {
    title: "Initial consultation",
    body: "We learn the organization in full: priorities, constraints, and the profile that will actually succeed there.",
  },
  {
    title: "Targeted search",
    body: "We approach proven performers, including people who are not on the market, and present your mandate with precision.",
  },
  {
    title: "Thorough screening",
    body: "Interviews, technical assessment, psychometric testing and references. You meet only the short list.",
  },
  {
    title: "Placement with a guarantee",
    body: "Every hire is backed by a six-month guarantee. If the fit is wrong, we stay on the search.",
  },
];

const processFr: Step[] = [
  {
    title: "Consultation initiale",
    body: "Nous apprenons à connaître l'organisation: priorités, contraintes, et le profil qui réussira vraiment chez vous.",
  },
  {
    title: "Recherche ciblée",
    body: "Nous approchons des professionnels éprouvés, y compris ceux qui ne sont pas en recherche, et présentons votre mandat avec précision.",
  },
  {
    title: "Évaluation rigoureuse",
    body: "Entretiens, évaluation technique, tests psychométriques et références. Vous ne rencontrez que la liste restreinte.",
  },
  {
    title: "Placement garanti",
    body: "Chaque embauche est couverte par une garantie de six mois. Si l'adéquation n'est pas là, nous poursuivons la recherche.",
  },
];

export const copy = {
  en: {
    metaHomeTitle:
      "Le HeadHunter — Talent for mining, manufacturing and heavy industry",
    metaHomeDescription:
      "Canada's bilingual headhunting partner for mining, manufacturing and heavy industry. Passive talent, precise matching, a six-month guarantee.",
    nav: {
      sectors: "Sectors",
      mining: "Mining",
      manufacturing: "Manufacturing",
      heavy: "Heavy industry",
      clients: "Employers",
      candidates: "Candidates",
      career: "Career services",
      about: "About",
      contact: "Contact",
      talk: "Talk to a specialist",
      menu: "Menu",
      close: "Close",
      skip: "Skip to content",
    },
    footer: {
      blurb:
        "A bilingual search practice for organizations that cannot afford a hiring mistake. Ontario, Québec and Alberta.",
      practice: "Practice",
      visit: "Contact",
      rights: "Le HeadHunter. Recruitment for industrial Canada.",
      offices: "Ontario · Québec · Alberta",
    },
    home: {
      kicker: "Mining · Manufacturing · Heavy industry",
      titleLead: "Securing",
      titleEm: "top talent",
      titleTrail: "for high-performing teams.",
      lede: "Recruitment for the roles that keep a site safe, a plant running, and a project on schedule. We work in English and French, across Canada.",
      primary: "Talk to a specialist",
      secondary: "For employers",
      edge: "Ontario · Québec · Alberta",
      ticker: [
        "Site leadership",
        "Mill & metallurgy",
        "Plant management",
        "Reliability",
        "HSE",
        "Project superintendents",
        "Automation",
        "Supply chain",
        "Quality",
        "Maintenance",
      ],
      trustKicker: "01 — The practice",
      trustTitle: "Trusted search. Quietly exceptional results.",
      trustBody:
        "We do not flood an inbox with résumés. With two decades in these sectors and a network built on real relationships, we deliver people who fit the work and the culture.",
      stats: [
        { value: "20+", label: "Years in talent acquisition" },
        { value: "6 mo", label: "Placement guarantee" },
        { value: "3", label: "Industries, exclusively" },
        { value: "EN · FR", label: "One bilingual team" },
      ],
      sectorKicker: "02 — Sectors",
      sectorTitle: "The expertise that sets a search apart.",
      sectors: [
        {
          key: "mining" as const,
          title: "Mining",
          body: "Leadership, engineering and operations for mines that cannot pause production to hope the next hire works out.",
        },
        {
          key: "manufacturing" as const,
          title: "Manufacturing",
          body: "Plant, quality, maintenance and supply-chain leaders who already understand the process, not just the job title.",
        },
        {
          key: "heavy" as const,
          title: "Heavy industry",
          body: "Steel, energy, engineering and heavy manufacturing. Safety, uptime and technical depth come first.",
        },
      ],
      explore: "Explore the practice",
      commitKicker: "03 — Commitment",
      commitTitle: "What you can expect from the first call.",
      commits: [
        {
          title: "Clear expectations",
          body: "A mandate with a real brief, a market read, and a plan that looks past the immediate vacancy.",
        },
        {
          title: "A vetted short list",
          body: "Qualified, pre-screened people. Dual interviews, background checks and psychometric assessment where it matters.",
        },
        {
          title: "Twenty years in your industry",
          body: "Not a generalist desk that learned your sector last quarter. The relationships are already in place.",
        },
      ],
      processKicker: "04 — Method",
      processTitle: "Three movements. No theatre.",
      steps: [
        {
          title: "Crystal-clear consultation",
          body: "We learn the organization, the goal and the constraint. Expectations are explicit, and the plan covers the hire in front of you and the one after it.",
        },
        {
          title: "Elite discovery and vetting",
          body: "We engage passive talent, including top performers at competitors. Brand, brief and rigorous evaluation do the sorting before you spend an hour in interviews.",
        },
        {
          title: "Precision placement",
          body: "You receive a short list matched to the work, backed by a risk-aware six-month guarantee.",
        },
      ],
      quote:
        "Leaders call when the role is too important to leave to a job board.",
      quoteBy: "Search for mining, manufacturing and heavy industry",
      doorsKicker: "05 — Who you are",
      doors: [
        {
          page: "clients" as const,
          index: "01",
          title: "Employers",
          body: "When hiring demands precision, not a stack of applications.",
        },
        {
          page: "candidates" as const,
          index: "02",
          title: "Candidates",
          body: "We often find you before you are looking. The conversation stays confidential.",
        },
      ],
      ctaTitle: "Take the next step today.",
      ctaBody:
        "Tell us the role, the site and the constraint. We will tell you honestly whether we are the right firm.",
      ctaAction: "Contact the team",
    },
    about: {
      metaTitle: "About — Le HeadHunter",
      metaDescription:
        "A human, sector-specific search partner for mining, manufacturing and heavy industry. More than twenty years in talent acquisition.",
      kicker: "About the firm",
      title: "When the hire matters most.",
      lede: "A trusted partner in talent acquisition, specialized in mining, manufacturing and heavy industry.",
      approachTitle: "Our approach",
      paragraphs: [
        "Successful recruitment goes well beyond a résumé. Behind every mandate is a team, a culture, an operational problem and a growth target.",
        "That is why the work is human, personal and proactive. Clients are treated as business partners, not as requisitions.",
        "A team with more than twenty years in talent acquisition helps organizations build crews that hold up under real operating pressure.",
      ],
      trust: "Leaders trust us to find the people who change how a site runs.",
      diffTitle: "The difference",
      diffs: [
        {
          title: "Hidden talent",
          body: "Access to people who are not applying, which is often the only edge that matters.",
        },
        {
          title: "Industry depth",
          body: "Mining, manufacturing and heavy industry are the practice. Not a vertical we visit.",
        },
        {
          title: "Context before candidates",
          body: "Environment, culture, operational pressure, and the kind of leader who will actually move the organization.",
        },
      ],
      imageAlt:
        "Industrial professionals across mining, fabrication and leadership",
    },
    clients: {
      metaTitle: "For employers — Le HeadHunter",
      metaDescription:
        "Hiring support for mining, manufacturing and heavy industry. Targeted search, rigorous screening and a six-month guarantee.",
      kicker: "For employers",
      title: "When hiring demands precision.",
      lede: "We connect you with proven professionals in mining, manufacturing and heavy industry, often before they enter the market.",
      supportTitle: "How a mandate actually runs",
      support: [
        "We learn the organization: culture, goals and the context around the seat.",
        "The role is sharpened, then a search strategy is built for it, not copied from the last one.",
        "A structured kickoff aligns hiring managers before anyone is approached.",
        "We map the market, read the competitors, and name the people worth a conversation.",
      ],
      includesTitle: "Included in the work",
      includes: [
        "Targeted search for hard-to-find candidates",
        "Screening for skill and cultural fit",
        "A process designed to protect your time",
        "Psychometric assessment when it adds signal",
        "A written candidate report",
        "Consistent updates, not silence between surprises",
      ],
      partnerTitle: "A strategic partner, not a résumé mill.",
      partnerBody:
        "The point is to reduce hiring risk and put someone in the seat who makes an impact in the first months. The work is delivered in French and English.",
      imageAlt: "Handshake and industrial leaders across site and shop floor",
    },
    candidates: {
      metaTitle: "For candidates — Le HeadHunter",
      metaDescription:
        "Confidential conversations for leaders and specialists in mining, manufacturing and heavy industry.",
      kicker: "For candidates",
      title: "We often find you before you are looking.",
      lede: "A different kind of relationship: real conversations, clear expectations, and no theatre around compensation or scope.",
      relationshipTitle: "What the relationship is",
      relationship: [
        "Personal. You speak with someone who knows the sector, not a script.",
        "Transparent. If a role is wrong, we say so.",
        "Useful beyond a single opening. Résumé and interview work live with our career services when you want them.",
      ],
      rolesTitle: "Where we place people",
      roles: [
        "Mining operations, projects and engineering",
        "Heavy industry and manufacturing leadership",
        "Plant operations",
        "Supply chain, quality and production",
        "Environment, health and safety leadership",
      ],
      ctaTitle: "Let’s talk, confidentially.",
      ctaBody:
        "You may not be looking. The right operation might still be looking for you.",
      careerLink: "Prepare with career services",
      imageAlt: "Leaders and trades across Canadian industrial sites",
    },
    career: {
      metaTitle: "Career services — Le HeadHunter",
      metaDescription:
        "Résumé writing, LinkedIn positioning and interview coaching for industrial and corporate professionals.",
      kicker: "Career services",
      title: "Show the work the way employers actually read it.",
      lede: "Résumés, LinkedIn and interview preparation for people in manufacturing, industrial and corporate roles. Built from twenty years on the hiring side of the table.",
      services: [
        {
          title: "Professional résumé",
          body: "A full rewrite or a precise redesign. Structure, proof and language aligned to the roles you want.",
        },
        {
          title: "LinkedIn",
          body: "A profile that reads clearly to recruiters and hiring managers, not a copy of the résumé.",
        },
        {
          title: "Career guidance",
          body: "How to position the search: which roles, which story, which market.",
        },
        {
          title: "Interview coaching",
          body: "Live practice against the questions these industries actually ask.",
        },
      ],
      approachTitle: "Résumé, done properly",
      approachBody:
        "We take the time to understand background, accomplishments, goals, industry and the opportunities you are actually pursuing. The document should sound like you and read like a result.",
      resumeTitle: "Résumé process",
      resume: [
        {
          title: "Intake",
          body: "A structured conversation on industry, progression and the work you want next.",
        },
        {
          title: "Evaluation",
          body: "A clear-eyed review of the current résumé.",
        },
        {
          title: "Refinement",
          body: "Language, proof and structure aligned to target roles.",
        },
        {
          title: "Debrief",
          body: "A one-hour review of the final version, so nothing ships that you would not defend.",
        },
      ],
      interviewTitle: "Interview coaching",
      interview: [
        {
          title: "Consultation",
          body: "One hour on how you communicate and what past interviews felt like.",
        },
        {
          title: "Preparation",
          body: "One hour sharpening the stories that carry your experience.",
        },
        {
          title: "Mock interview",
          body: "A session built like the real room, including the hard questions.",
        },
        {
          title: "Strategy",
          body: "A plan for the specific interview in front of you.",
        },
        {
          title: "Follow-up",
          body: "A debrief after the real conversation, if you want it.",
        },
      ],
      whyTitle: "Why this desk",
      why: [
        "More than twenty years in talent acquisition",
        "Manufacturing, industrial and corporate fluency",
        "A human, personal working style",
        "A working knowledge of what employers and recruiters skim for",
        "Documents that meet the current market, not a template from 2014",
      ],
    },
    contact: {
      metaTitle: "Contact — Le HeadHunter",
      metaDescription:
        "Talk to Le HeadHunter about a hire or a confidential career conversation. 514.608.7777 · info@leheadhunter.ca.",
      kicker: "Contact",
      title: "Tell us who you need.",
      lede: "Canada’s bilingual headhunting partner for mining, manufacturing and heavy industry. We look for people who are not actively applying.",
      points: [
        "Offices in Ontario, Alberta and Québec",
        "Fully bilingual, French and English",
        "Clients across Canada and abroad",
      ],
      phone: "514.608.7777",
      phoneHref: "tel:+15146087777",
      email: "info@leheadhunter.ca",
      asideTitle: "Strengthen the operation with the right hire.",
      asideBody:
        "Say who you need and what is at stake. If you are a candidate, say where you want the next chapter to be.",
      formTitle: "Send a note",
      name: "Name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      iAm: "I am",
      employer: "An employer hiring",
      candidate: "A candidate",
      careerSeeker: "Looking for career services",
      sector: "Sector",
      sectorAny: "Not sure yet",
      message: "What should we know?",
      submit: "Prepare email",
      successTitle: "Your note is ready to send.",
      successBody:
        "Your email app should open a message to info@leheadhunter.ca. If it does not, call or write us directly. Nothing is stored on this site.",
      error: "Add your name, a valid email and a short note.",
      bookKicker: "Book a call",
      bookTitle: "Let's start a conversation",
      bookLede:
        "Pick a time that works. If nothing fits, email us and we'll find something that does.",
      bookCard1Title: "Discovery call",
      bookCard1Meta: "30 min · Free",
      bookCard1Body:
        "A short call to understand the role, the stakes, and whether we are the right search partner.",
      bookCard2Title: "Search briefing",
      bookCard2Meta: "45–60 min · By invitation",
      bookCard2Body:
        "For active mandates: scope, profile, timeline, and how we will approach the market.",
      messageSectionTitle: "Or send a message",
      messageSectionLede: "We typically respond within 1–2 business days.",
    },
    sectors: {
      mining: {
        metaTitle: "Mining recruitment — Le HeadHunter",
        metaDescription:
          "Specialized mining recruitment across Canada. Leadership, engineering, processing, maintenance and HSE. Six-month guarantee.",
        kicker: "Mining",
        title: "When you cannot afford a hiring mistake.",
        lede: "Search for critical and hard-to-fill mining roles, where the wrong person shows up in safety, tonnes and cost.",
        paragraphs: [
          "In complex, high-risk operations we help you choose professionals whose impact is direct: safety, productivity and the long run of the asset.",
          "Offices in Ontario and Québec, bilingual in English and French, supporting industrial employers across Canada and internationally.",
        ],
        image: "/media/mining.jpg",
        imageAlt: "Open-pit mine benches and a flooded pit",
        rolesTitle: "Roles we take on",
        roles: [
          "Corporate executives, general managers and site leaders",
          "Human resources and administration leadership",
          "Project managers and superintendents, from feasibility to commissioning and optimization",
          "Underground and open-pit mining engineers",
          "Mechanical, civil, structural, metallurgical, processing, electrical, controls and automation",
          "Health, safety and environment",
          "Mill management, metallurgy and processing",
          "Production and maintenance",
          "Quality assurance and compliance",
        ],
        expertiseTitle: "A desk that stays in mining",
        points: [
          {
            title: "Mining expertise",
            body: "From exploration and extraction through processing and maintenance. Candidates are judged on technical, operating and safety reality.",
          },
          {
            title: "Access to scarce people",
            body: "We approach highly qualified specialists, including passive candidates, before they are lost to a competitor.",
          },
          {
            title: "Precise matching",
            body: "Culture, safety standard and the long strategic arc. Not only this quarter’s job description.",
          },
          {
            title: "Efficient search",
            body: "A refined process so the operation is not dragged through a parade of almosts.",
          },
          {
            title: "Compliance and safety",
            body: "Certifications, regulatory fit and safety record are part of the evaluation, not an afterthought.",
          },
          {
            title: "A workforce partner",
            body: "Market intelligence and hiring plans that sit beside HR and site leadership.",
          },
        ],
        processTitle: "How a mining search runs",
        steps: processEn,
        ctaTitle: "Strengthen the operation with the right hire.",
        ctaBody:
          "Tell us the site, the roster gap and what failure would cost.",
      },
      manufacturing: {
        metaTitle: "Manufacturing recruitment — Le HeadHunter",
        metaDescription:
          "Headhunting for manufacturing: plant leadership, quality, maintenance, supply chain and HSE.",
        kicker: "Manufacturing",
        title: "Talent that keeps the line honest.",
        lede: "Specialized search for critical manufacturing roles, where expertise shows up in throughput, quality and uptime.",
        paragraphs: [
          "In complex plants we help you select people whose judgment drives productivity and the long performance of the operation.",
          "Ontario and Québec, bilingual, supporting manufacturers across Canada and internationally.",
        ],
        image: "/media/manufacturing.jpg",
        imageAlt: "Technicians and engineers beside heavy plant equipment",
        rolesTitle: "Roles we take on",
        roles: [
          "Plant operations and production leaders",
          "Human resources and administration management",
          "Quality assurance and compliance",
          "Supply chain and logistics managers",
          "Lean and continuous improvement",
          "Maintenance and engineering",
          "Health, safety and environment",
          "Procurement and inventory",
        ],
        expertiseTitle: "Built inside manufacturing, not beside it",
        points: [
          {
            title: "Process fluency",
            body: "Production, quality, maintenance and the regulatory frame. Candidates are matched to how the plant actually runs.",
          },
          {
            title: "Relationships that open doors",
            body: "Years alongside plant managers, engineers and executives. That is how passive talent is reached.",
          },
          {
            title: "Precision matching",
            body: "Culture, production standard and strategy, beyond the vacancy in front of us.",
          },
          {
            title: "Low disruption",
            body: "A tight process so leadership time stays on the operation.",
          },
          {
            title: "Safety and compliance",
            body: "Tickets, regulatory adherence and safety habits are verified.",
          },
          {
            title: "Workforce partnership",
            body: "Insight and planning alongside HR, not a stack of profiles and a goodbye.",
          },
        ],
        processTitle: "How a manufacturing search runs",
        steps: processEn,
        ctaTitle: "Raise the standard of the next hire.",
        ctaBody:
          "Bring us the line, the gap and the standard you will not compromise.",
      },
      heavy: {
        metaTitle: "Heavy industry recruitment — Le HeadHunter",
        metaDescription:
          "Recruitment for heavy industry: engineering, energy, construction and heavy manufacturing leadership.",
        kicker: "Heavy industry",
        title: "Hires for high-stakes environments.",
        lede: "Search for critical roles in engineering, construction, energy and heavy manufacturing.",
        paragraphs: [
          "We help you select professionals whose expertise carries safety, productivity and the long performance of the asset.",
          "Bilingual coverage from Ontario and Québec for employers across Canada and internationally.",
        ],
        image: "/media/heavy.jpg",
        imageAlt: "Welder cutting metal in a heavy industrial shop",
        rolesTitle: "Roles we take on",
        roles: [
          "Operational excellence and senior management",
          "Human resources and administration leadership",
          "Plant and facility leaders",
          "Maintenance and reliability",
          "Environment, health and safety",
          "Production supervisors and managers",
          "Engineers and project managers",
          "Quality assurance and compliance",
        ],
        expertiseTitle: "Heavy industry, treated as its own craft",
        points: [
          {
            title: "Deep industry knowledge",
            body: "Engineering, manufacturing, energy and construction. Technical and operating demands are not theoretical.",
          },
          {
            title: "People who are not looking",
            body: "We go to high performers who will not answer a posting.",
          },
          {
            title: "Precision matching",
            body: "Culture, safety standard and the strategic horizon, not a keyword match.",
          },
          {
            title: "Speed without carelessness",
            body: "Critical seats filled without turning the process into downtime.",
          },
          {
            title: "Compliance first",
            body: "Certifications, regulatory fit and safety standards are checked before a name reaches you.",
          },
          {
            title: "An extension of HR",
            body: "Market insight and workforce planning, used like a partner rather than a vendor.",
          },
        ],
        processTitle: "How a heavy-industry search runs",
        steps: [
          {
            title: "Needs assessment",
            body: "We listen to the current pressure, then define the hiring priority and the profile.",
          },
          {
            title: "Targeted search",
            body: "We engage proven performers, including people inside competing operations.",
          },
          {
            title: "Comprehensive vetting",
            body: "Interviews, technical assessment and background checks.",
          },
          {
            title: "Placement with confidence",
            body: "A six-month guarantee stands behind the hire.",
          },
        ],
        ctaTitle: "Get the talent the operation deserves.",
        ctaBody:
          "Tell us the environment and the standard. We will tell you who is actually reachable.",
      },
    } satisfies Record<SectorKey, SectorCopy>,
    ctaShared: "Contact us",
  },
  fr: {
    metaHomeTitle:
      "Le HeadHunter — Talents pour les mines, le manufacturier et l'industrie lourde",
    metaHomeDescription:
      "Partenaire bilingue de chasse de têtes pour les mines, le manufacturier et l'industrie lourde. Talents passifs, adéquation précise, garantie de six mois.",
    nav: {
      sectors: "Secteurs",
      mining: "Mines",
      manufacturing: "Manufacturier",
      heavy: "Industrie lourde",
      clients: "Employeurs",
      candidates: "Candidats",
      career: "Services de carrière",
      about: "À propos",
      contact: "Contact",
      talk: "Discutez avec un spécialiste",
      menu: "Menu",
      close: "Fermer",
      skip: "Aller au contenu",
    },
    footer: {
      blurb:
        "Un cabinet bilingue pour les organisations qui ne peuvent pas se tromper d'embauche. Ontario, Québec et Alberta.",
      practice: "Le cabinet",
      visit: "Contact",
      rights: "Le HeadHunter. Recrutement pour l'industrie canadienne.",
      offices: "Ontario · Québec · Alberta",
    },
    home: {
      kicker: "Mines · Manufacturier · Industrie lourde",
      titleLead: "Des",
      titleEm: "talents d'élite",
      titleTrail: "pour des équipes d'exception.",
      lede: "Le recrutement des rôles qui gardent un site sûr, une usine en marche et un projet à l'heure. Nous travaillons en français et en anglais, partout au Canada.",
      primary: "Discutez avec un spécialiste",
      secondary: "Pour les employeurs",
      edge: "Ontario · Québec · Alberta",
      ticker: [
        "Direction de site",
        "Usine et métallurgie",
        "Direction d'usine",
        "Fiabilité",
        "SSE",
        "Surintendants de projet",
        "Automatisation",
        "Chaîne d'approvisionnement",
        "Qualité",
        "Maintenance",
      ],
      trustKicker: "01 — Le cabinet",
      trustTitle:
        "Un recrutement de confiance. Des résultats qui se voient sur le terrain.",
      trustBody:
        "Nous ne noyons pas une boîte de réception sous les CV. Avec vingt ans dans ces secteurs et un réseau bâti sur de vraies relations, nous présentons des personnes qui conviennent au travail et à la culture.",
      stats: [
        { value: "20+", label: "Ans en acquisition de talents" },
        { value: "6 mois", label: "Garantie de placement" },
        { value: "3", label: "Industries, exclusivement" },
        { value: "FR · EN", label: "Une équipe bilingue" },
      ],
      sectorKicker: "02 — Secteurs",
      sectorTitle: "L'expertise qui change une recherche.",
      sectors: [
        {
          key: "mining" as const,
          title: "Mines",
          body: "Direction, ingénierie et opérations pour des sites qui ne peuvent pas arrêter la production en espérant que la prochaine embauche tienne.",
        },
        {
          key: "manufacturing" as const,
          title: "Manufacturier",
          body: "Direction d'usine, qualité, maintenance et chaîne d'approvisionnement: des gens qui comprennent le procédé, pas seulement le titre.",
        },
        {
          key: "heavy" as const,
          title: "Industrie lourde",
          body: "Acier, énergie, ingénierie et fabrication lourde. La sécurité, la disponibilité et la profondeur technique passent avant le reste.",
        },
      ],
      explore: "Voir la pratique",
      commitKicker: "03 — Engagement",
      commitTitle: "Ce que vous pouvez attendre du premier appel.",
      commits: [
        {
          title: "Des attentes claires",
          body: "Un mandat avec un vrai brief, une lecture du marché, et un plan qui dépasse le poste vacant.",
        },
        {
          title: "Une liste déjà filtrée",
          body: "Des personnes qualifiées et présélectionnées. Entretiens, antécédents et tests psychométriques quand ils éclairent.",
        },
        {
          title: "Vingt ans dans votre industrie",
          body: "Pas un bureau généraliste qui a découvert votre secteur le trimestre dernier.",
        },
      ],
      processKicker: "04 — Méthode",
      processTitle: "Trois mouvements. Pas de théâtre.",
      steps: [
        {
          title: "Une consultation limpide",
          body: "Nous comprenons l'organisation, l'objectif et la contrainte. Les attentes sont explicites, pour cette embauche et la suivante.",
        },
        {
          title: "Repérage et évaluation",
          body: "Nous engageons les talents passifs, y compris les meilleurs chez vos concurrents. La marque, le brief et une évaluation rigoureuse trient avant vos heures d'entrevue.",
        },
        {
          title: "Le talent juste, assuré",
          body: "Une liste courte, adaptée au travail, appuyée par une garantie de six mois.",
        },
      ],
      quote:
        "Les dirigeants appellent quand le rôle est trop important pour une offre d'emploi.",
      quoteBy:
        "Recherche pour les mines, le manufacturier et l'industrie lourde",
      doorsKicker: "05 — Qui vous êtes",
      doors: [
        {
          page: "clients" as const,
          index: "01",
          title: "Employeurs",
          body: "Quand l'embauche exige de la précision, pas une pile de candidatures.",
        },
        {
          page: "candidates" as const,
          index: "02",
          title: "Candidats",
          body: "Nous vous trouvons souvent avant que vous cherchiez. La conversation reste confidentielle.",
        },
      ],
      ctaTitle: "Passez à l'étape suivante.",
      ctaBody:
        "Dites-nous le rôle, le site et la contrainte. Nous vous dirons honnêtement si nous sommes le bon cabinet.",
      ctaAction: "Écrire à l'équipe",
    },
    about: {
      metaTitle: "À propos — Le HeadHunter",
      metaDescription:
        "Un partenaire de recherche humain et sectoriel pour les mines, le manufacturier et l'industrie lourde.",
      kicker: "À propos",
      title: "Quand l'embauche compte vraiment.",
      lede: "Un partenaire de confiance en acquisition de talents, spécialisé dans les secteurs minier, manufacturier et de l'industrie lourde.",
      approachTitle: "Notre approche",
      paragraphs: [
        "Un bon recrutement va bien au-delà d'un CV. Derrière chaque mandat, il y a une équipe, une culture, des défis opérationnels et des objectifs de croissance bien réels.",
        "C'est pourquoi nous privilégions une approche humaine, personnalisée et proactive, et accompagnons nos clients comme de véritables partenaires d'affaires.",
        "Avec plus de vingt ans en acquisition de talents, nous contribuons à bâtir des équipes solides, capables de tenir sous la pression réelle des opérations.",
      ],
      trust:
        "Les décideurs nous font confiance pour recruter les personnes qui changent la façon dont un site tourne.",
      diffTitle: "Notre différence",
      diffs: [
        {
          title: "Talents discrets",
          body: "L'accès à des personnes qui ne postulent pas. C'est souvent le seul avantage qui compte.",
        },
        {
          title: "Profondeur sectorielle",
          body: "Mines, manufacturier et industrie lourde sont la pratique. Pas un secteur que l'on visite.",
        },
        {
          title: "Le contexte avant les candidats",
          body: "Votre environnement, votre culture, vos enjeux, et le type de leader qui fera vraiment une différence.",
        },
      ],
      imageAlt: "Professionnels de l'industrie, de la mine à la direction",
    },
    clients: {
      metaTitle: "Employeurs — Le HeadHunter",
      metaDescription:
        "Solutions de recrutement pour les mines, le manufacturier et l'industrie lourde. Recherche ciblée et garantie de six mois.",
      kicker: "Employeurs",
      title: "Quand l'embauche exige de la précision.",
      lede: "Nous vous relions à des professionnels éprouvés dans les mines, le manufacturier et l'industrie lourde, souvent avant qu'ils n'entrent sur le marché.",
      supportTitle: "Comment un mandat se déroule",
      support: [
        "Nous comprenons l'organisation: culture, objectifs et contexte du poste.",
        "Le rôle est précisé, puis une stratégie de recherche est bâtie pour lui.",
        "Un lancement structuré aligne les gestionnaires avant la première approche.",
        "Nous cartographions le marché, lisons la concurrence et nommons les personnes qui valent une conversation.",
      ],
      includesTitle: "Ce qui est inclus",
      includes: [
        "Recherche ciblée de profils rares",
        "Évaluation des compétences et de l'adéquation culturelle",
        "Un processus qui protège votre temps",
        "Tests psychométriques lorsqu'ils ajoutent un signal",
        "Un rapport écrit sur les candidats",
        "Des mises à jour suivies, pas de silence entre deux surprises",
      ],
      partnerTitle: "Un partenaire stratégique, pas une usine à CV.",
      partnerBody:
        "Le but est de réduire le risque d'embauche et d'installer quelqu'un qui a un impact dès les premiers mois. Le travail se fait en français et en anglais.",
      imageAlt: "Poignée de main et leaders industriels sur le terrain",
    },
    candidates: {
      metaTitle: "Candidats — Le HeadHunter",
      metaDescription:
        "Conversations confidentielles pour les leaders et spécialistes des mines, du manufacturier et de l'industrie lourde.",
      kicker: "Candidats",
      title: "Nous vous trouvons souvent avant que vous cherchiez.",
      lede: "Une relation différente: de vraies conversations, des attentes claires, et aucune mise en scène autour du mandat ou de la rémunération.",
      relationshipTitle: "La nature de la relation",
      relationship: [
        "Personnelle. Vous parlez à quelqu'un qui connaît le secteur, pas à un script.",
        "Transparente. Si un rôle ne convient pas, nous le disons.",
        "Utile au-delà d'un poste. Le CV et l'entrevue se travaillent avec nos services de carrière, si vous le souhaitez.",
      ],
      rolesTitle: "Là où nous plaçons",
      roles: [
        "Opérations minières, projets et ingénierie",
        "Direction en industrie lourde et manufacturière",
        "Exploitation d'usine",
        "Chaîne d'approvisionnement, qualité et production",
        "Direction en environnement, santé et sécurité",
      ],
      ctaTitle: "Parlons-en, en toute confidentialité.",
      ctaBody:
        "Vous ne cherchez peut-être pas. La bonne opération, elle, vous cherche peut-être.",
      careerLink: "Se préparer avec les services de carrière",
      imageAlt: "Leaders et métiers sur des sites industriels canadiens",
    },
    career: {
      metaTitle: "Services de carrière — Le HeadHunter",
      metaDescription:
        "Rédaction de CV, positionnement LinkedIn et coaching d'entrevue pour les professionnels industriels.",
      kicker: "Services de carrière",
      title: "Présenter le parcours comme les employeurs le lisent vraiment.",
      lede: "CV, LinkedIn et préparation d'entrevue pour les rôles manufacturiers, industriels et corporatifs. Vingt ans du côté de ceux qui embauchent.",
      services: [
        {
          title: "CV professionnel",
          body: "Réécriture complète ou refonte précise. Structure, preuves et langage alignés sur les rôles visés.",
        },
        {
          title: "LinkedIn",
          body: "Un profil clair pour les recruteurs et les gestionnaires, pas une copie du CV.",
        },
        {
          title: "Orientation",
          body: "Comment positionner la recherche: quels rôles, quel récit, quel marché.",
        },
        {
          title: "Coaching d'entrevue",
          body: "De la pratique réelle, sur les questions que ces industries posent vraiment.",
        },
      ],
      approachTitle: "Le CV, fait correctement",
      approachBody:
        "Nous prenons le temps de comprendre le parcours, les réalisations, les objectifs, l'industrie et les occasions que vous visez. Le document doit vous ressembler et se lire comme un résultat.",
      resumeTitle: "Processus — CV",
      resume: [
        {
          title: "Prise de brief",
          body: "Une conversation structurée sur l'industrie, la progression et la suite souhaitée.",
        },
        { title: "Évaluation", body: "Une lecture franche du CV actuel." },
        {
          title: "Refonte",
          body: "Langage, preuves et structure alignés sur les rôles cibles.",
        },
        {
          title: "Retour",
          body: "Une heure pour revoir la version finale, afin que rien ne parte que vous ne défendriez pas.",
        },
      ],
      interviewTitle: "Coaching d'entrevue",
      interview: [
        {
          title: "Consultation",
          body: "Une heure sur votre communication et vos entrevues passées.",
        },
        {
          title: "Préparation",
          body: "Une heure pour aiguiser les récits qui portent votre expérience.",
        },
        {
          title: "Simulation",
          body: "Une séance construite comme la vraie salle, questions difficiles comprises.",
        },
        {
          title: "Stratégie",
          body: "Un plan pour l'entrevue précise qui vous attend.",
        },
        {
          title: "Suivi",
          body: "Un retour après la vraie conversation, si vous le souhaitez.",
        },
      ],
      whyTitle: "Pourquoi ce bureau",
      why: [
        "Plus de vingt ans en acquisition de talents",
        "Aisance manufacturière, industrielle et corporative",
        "Une façon de travailler humaine et personnalisée",
        "Une connaissance concrète de ce que les employeurs survolent",
        "Des documents au standard du marché actuel",
      ],
    },
    contact: {
      metaTitle: "Contact — Le HeadHunter",
      metaDescription:
        "Parlez à Le HeadHunter d'une embauche ou d'une conversation confidentielle. 514.608.7777 · info@leheadhunter.ca.",
      kicker: "Contact",
      title: "Dites-nous de qui vous avez besoin.",
      lede: "Le partenaire bilingue de chasse de têtes pour les mines, le manufacturier et l'industrie lourde. Nous cherchons des personnes qui ne postulent pas.",
      points: [
        "Bureaux en Ontario, en Alberta et au Québec",
        "Entièrement bilingue, français et anglais",
        "Clients partout au Canada et à l'international",
      ],
      phone: "514.608.7777",
      phoneHref: "tel:+15146087777",
      email: "info@leheadhunter.ca",
      asideTitle: "Renforcez l'opération avec la bonne embauche.",
      asideBody:
        "Dites qui vous cherchez et ce qui est en jeu. Si vous êtes candidat, dites où vous voulez que le prochain chapitre se passe.",
      formTitle: "Écrire un mot",
      name: "Nom",
      emailLabel: "Courriel",
      phoneLabel: "Téléphone",
      iAm: "Je suis",
      employer: "Un employeur qui recrute",
      candidate: "Un candidat",
      careerSeeker: "À la recherche de services de carrière",
      sector: "Secteur",
      sectorAny: "Pas encore certain",
      message: "Que devons-nous savoir?",
      submit: "Préparer le courriel",
      successTitle: "Votre message est prêt à partir.",
      successBody:
        "Votre application courriel devrait ouvrir un message vers info@leheadhunter.ca. Sinon, appelez-nous ou écrivez-nous directement. Rien n'est enregistré sur ce site.",
      error: "Indiquez votre nom, un courriel valide et une courte note.",
      bookKicker: "Réserver un appel",
      bookTitle: "Commençons la conversation",
      bookLede:
        "Choisissez un créneau qui vous convient. Si rien ne convient, écrivez-nous et nous trouverons une solution.",
      bookCard1Title: "Appel découverte",
      bookCard1Meta: "30 min · Gratuit",
      bookCard1Body:
        "Un court échange pour comprendre le poste, les enjeux, et si nous sommes le bon partenaire de recherche.",
      bookCard2Title: "Brief de recherche",
      bookCard2Meta: "45–60 min · Sur invitation",
      bookCard2Body:
        "Pour les mandats actifs: périmètre, profil, échéancier, et comment nous aborderons le marché.",
      messageSectionTitle: "Ou envoyez un message",
      messageSectionLede:
        "Nous répondons habituellement en 1 à 2 jours ouvrables.",
    },
    sectors: {
      mining: {
        metaTitle: "Recrutement minier — Le HeadHunter",
        metaDescription:
          "Recrutement minier spécialisé au Canada. Direction, ingénierie, traitement, maintenance et SSE. Garantie de six mois.",
        kicker: "Mines",
        title: "Quand une erreur d'embauche coûte trop cher.",
        lede: "Recherche pour les postes miniers critiques et difficiles à pourvoir, là où la mauvaise personne se voit dans la sécurité, les tonnes et les coûts.",
        paragraphs: [
          "Dans des environnements complexes et à risque élevé, nous vous aidons à choisir des professionnels dont l'impact est direct: sécurité, productivité et durée de l'actif.",
          "Bureaux en Ontario et au Québec, expertise bilingue, au service d'employeurs industriels au Canada et à l'international.",
        ],
        image: "/media/mining.jpg",
        imageAlt: "Gradins d'une mine à ciel ouvert",
        rolesTitle: "Postes que nous couvrons",
        roles: [
          "Direction corporative, direction générale et leaders de site",
          "Ressources humaines et gestion administrative",
          "Chefs de projet et surintendants, de la faisabilité à la mise en service et à l'optimisation",
          "Ingénieurs miniers, souterrain et ciel ouvert",
          "Mécanique, civil, structure, métallurgie, traitement, électricité, contrôle et automatisation",
          "Santé, sécurité et environnement",
          "Direction d'usine, métallurgie et traitement",
          "Production et maintenance",
          "Assurance qualité et conformité",
        ],
        expertiseTitle: "Un bureau qui reste dans le minier",
        points: [
          {
            title: "Expertise minière",
            body: "De l'exploration à l'extraction, au traitement et à la maintenance. Les candidats sont jugés sur la réalité technique, opérationnelle et de sécurité.",
          },
          {
            title: "Accès aux profils rares",
            body: "Nous approchons des spécialistes hautement qualifiés, y compris les candidats passifs.",
          },
          {
            title: "Adéquation précise",
            body: "Culture, norme de sécurité et horizon stratégique. Pas seulement la description de poste du trimestre.",
          },
          {
            title: "Recherche efficace",
            body: "Un processus resserré pour ne pas faire défiler l'opération devant une suite de presque.",
          },
          {
            title: "Conformité et sécurité",
            body: "Certifications, cadre réglementaire et dossier de sécurité font partie de l'évaluation.",
          },
          {
            title: "Partenaire de main-d'œuvre",
            body: "Lecture du marché et plans d'embauche aux côtés des RH et de la direction de site.",
          },
        ],
        processTitle: "Le déroulement d'une recherche minière",
        steps: processFr,
        ctaTitle: "Renforcez l'opération avec la bonne personne.",
        ctaBody:
          "Dites-nous le site, le trou dans l'effectif et ce qu'un échec coûterait.",
      },
      manufacturing: {
        metaTitle: "Recrutement manufacturier — Le HeadHunter",
        metaDescription:
          "Chasse de têtes pour le manufacturier: direction d'usine, qualité, maintenance, logistique et SSE.",
        kicker: "Manufacturier",
        title: "Des talents qui gardent la ligne honnête.",
        lede: "Recherche spécialisée pour les postes manufacturiers critiques, là où l'expertise se voit dans le débit, la qualité et la disponibilité.",
        paragraphs: [
          "Dans des usines complexes, nous vous aidons à choisir des professionnels dont le jugement porte la productivité et la performance à long terme.",
          "Ontario et Québec, équipe bilingue, au service des manufacturiers au Canada et à l'international.",
        ],
        image: "/media/manufacturing.jpg",
        imageAlt: "Techniciens et ingénieurs auprès d'équipement lourd",
        rolesTitle: "Postes que nous couvrons",
        roles: [
          "Direction des opérations et de la production",
          "Ressources humaines et gestion administrative",
          "Assurance qualité et conformité",
          "Logistique et chaîne d'approvisionnement",
          "Production à valeur ajoutée et amélioration continue",
          "Maintenance et ingénierie",
          "Santé, sécurité et environnement",
          "Approvisionnement et stocks",
        ],
        expertiseTitle: "Construit dans le manufacturier, pas à côté",
        points: [
          {
            title: "Maîtrise du procédé",
            body: "Production, qualité, maintenance et cadre réglementaire. Les candidats sont alignés sur la façon dont l'usine tourne vraiment.",
          },
          {
            title: "Des relations qui ouvrent des portes",
            body: "Des années auprès des directeurs d'usine, ingénieurs et dirigeants. C'est ainsi que l'on joint les talents passifs.",
          },
          {
            title: "Adéquation précise",
            body: "Culture, norme de production et stratégie, au-delà du poste vacant.",
          },
          {
            title: "Peu de perturbation",
            body: "Un processus serré pour que le temps de direction reste sur l'opération.",
          },
          {
            title: "Sécurité et conformité",
            body: "Cartes de compétence, conformité et habitudes de sécurité sont vérifiées.",
          },
          {
            title: "Partenariat",
            body: "Lecture et planification aux côtés des RH, pas une pile de profils et un au revoir.",
          },
        ],
        processTitle: "Le déroulement d'une recherche manufacturière",
        steps: processFr,
        ctaTitle: "Élevez le standard de la prochaine embauche.",
        ctaBody:
          "Apportez-nous la ligne, l'écart et le standard que vous ne compromettez pas.",
      },
      heavy: {
        metaTitle: "Recrutement en industrie lourde — Le HeadHunter",
        metaDescription:
          "Recrutement pour l'industrie lourde: ingénierie, énergie, construction et direction manufacturière.",
        kicker: "Industrie lourde",
        title: "Des embauches pour les environnements à enjeux élevés.",
        lede: "Recherche de postes critiques en ingénierie, construction, énergie et fabrication lourde.",
        paragraphs: [
          "Nous vous aidons à choisir des professionnels dont l'expertise porte la sécurité, la productivité et la performance durable de l'actif.",
          "Couverture bilingue depuis l'Ontario et le Québec, pour des employeurs au Canada et à l'international.",
        ],
        image: "/media/heavy.jpg",
        imageAlt: "Soudeur dans un atelier industriel lourd",
        rolesTitle: "Postes que nous couvrons",
        roles: [
          "Excellence opérationnelle et direction",
          "Ressources humaines et gestion administrative",
          "Direction d'usine et d'installation",
          "Maintenance et fiabilité",
          "Environnement, santé et sécurité",
          "Supervision et gestion de production",
          "Ingénieurs et chefs de projet",
          "Assurance qualité et conformité",
        ],
        expertiseTitle: "L'industrie lourde, traitée comme un métier",
        points: [
          {
            title: "Connaissance profonde",
            body: "Ingénierie, fabrication, énergie et construction. Les exigences techniques et opérationnelles ne sont pas théoriques.",
          },
          {
            title: "Des gens qui ne cherchent pas",
            body: "Nous allons vers des performeurs qui ne répondront pas à une offre.",
          },
          {
            title: "Adéquation précise",
            body: "Culture, norme de sécurité et horizon stratégique. Pas une correspondance de mots-clés.",
          },
          {
            title: "Vite, sans bâcler",
            body: "Les postes critiques se comblent sans transformer le processus en arrêt.",
          },
          {
            title: "La conformité d'abord",
            body: "Certifications, cadre réglementaire et normes de sécurité sont vérifiés avant qu'un nom vous parvienne.",
          },
          {
            title: "Un prolongement des RH",
            body: "Lecture du marché et planification, en partenaire plutôt qu'en fournisseur.",
          },
        ],
        processTitle: "Le déroulement d'une recherche en industrie lourde",
        steps: [
          {
            title: "Analyse du besoin",
            body: "Nous écoutons la pression actuelle, puis définissons la priorité d'embauche et le profil.",
          },
          {
            title: "Recherche ciblée",
            body: "Nous engageons des performeurs éprouvés, y compris dans des opérations concurrentes.",
          },
          {
            title: "Évaluation complète",
            body: "Entretiens, évaluation technique et vérifications d'antécédents.",
          },
          {
            title: "Placement en confiance",
            body: "Une garantie de six mois accompagne l'embauche.",
          },
        ],
        ctaTitle: "Le talent que l'opération mérite.",
        ctaBody:
          "Dites-nous l'environnement et le standard. Nous vous dirons qui est réellement joignable.",
      },
    } satisfies Record<SectorKey, SectorCopy>,
    ctaShared: "Nous contacter",
  },
} as const;

export type Copy = (typeof copy)["en"];
