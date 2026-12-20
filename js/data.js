const projectsData = [
  {
    id: "hiv",
    donors: "USAID through Project HOPE and MENA; BMZ through Médecins du Monde (Afar RMNCH)",
    title: "Reproductive and Primary Health Program",
    category: "Health and Nutrition",
    years: "2008–2026",
    locations: "Addis Ababa (Gullele), Hawassa (Sidama), Dilla, Sodo, Afar (Chifra and Zone 5), Benishangul-Gumuz, Oromia, Kaffa",
    summary: "HIV prevention and care, sexual and reproductive health, maternal and child health, and nutrition services delivered with communities and health facilities. The MULU and MULU KP work includes female sex workers and other key and priority populations.",
    timeline: [
      { year: "2020–2026", details: ["Family-focused HIV prevention, care and treatment projects in Gullele and Hawassa each listed 50,000 beneficiaries."] },
      { year: "2018–2019", details: ["With Project HOPE under USAID’s Community HIV Care and Treatment activity, CVDA provided HIV testing, care, support and re-engagement services."] },
      { year: "2018–2021", details: ["Growth through Nutrition communication activities across nine woredas listed 20,000 beneficiaries."] },
      { year: "2016–2018", details: ["Reproductive, maternal and neonatal health services in Afar listed 6,500 beneficiaries."] },
      { year: "2008–2010", details: ["HIV prevention, care and support along the Blue Nile–Guba road corridor listed 5,000 beneficiaries."] }
    ]
  },
  {
    id: "wash",
    donors: "USAID through AECOM (Lowland WASH)",
    title: "Water Supply, Sanitation and Hygiene (WASH)",
    category: "WASH",
    years: "2016–2019",
    locations: "Afar (Zone 3, Gewane and Gelalo)",
    summary: "Improving clean water access, sanitation facilities, and hygiene behaviour in pastoralist and rural communities.",
    timeline: [
      { year: "2016–2017 and 2018–2019", details: ["Under USAID’s Lowland WASH Activity, AECOM supported hygiene and sanitation awareness and training for local artisans in Gewane and Gelalo."] }
    ]
  },
  {
    id: "livelihoods",
    donors: "Embassy of France (urban gardens); Sida through SLUF (watershed management)",
    title: "Livelihood Diversification Program",
    category: "Environment and Agriculture",
    years: "2006/07–2019",
    locations: "Addis Ababa (Gullele), Hawassa, Oromia (Ada Berga and Muger), Somali Region",
    summary: "Empowering destitute women, PLWHA, and vulnerable youth through urban gardening, poultry, savings groups, and income-generating activities.",
    timeline: [
      { year: "2016–2018", details: ["The Embassy of France supported urban garden development that improved food intake and livelihoods for 144 households."] },
      { year: "2011–2013", details: ["Sida/SLUF-supported multipurpose watershed management in the Muger River catchment, West Shewa, listed 3,500 beneficiaries."] },
      { year: "2010–2011", details: ["Integrated watershed management in the Muger River catchment, West Shewa."] },
      { year: "2006/07–2008", details: ["Organic urban gardening supported women and children affected by HIV in Addis Ababa and Awassa.", "Household poultry activities in Addis Ababa listed 30 beneficiaries."] }
    ]
  },
  {
    id: "education",
    donors: "Creative Associates International (READ II)",
    title: "Education Program",
    category: "Education",
    years: "2014–2021",
    locations: "Sidama Region, Afar (Ide-lela)",
    summary: "Reading and writing support for early-grade learners in Sidama, alongside integrated functional adult education in Afar.",
    timeline: [
      { year: "2019–2021", details: [
        "Under Creative Associates International’s READ II Community Outreach grant, CVDA reopened 190 reading camps.",
        "Trained 1,104 volunteer Community Literacy Leaders.",
        "Trained 276 mother-tongue teachers."
      ]},
      { year: "2014–2016", details: ["Integrated functional adult education in Afar listed 1,000 beneficiaries."] }
    ]
  },
  {
    id: "rise",
    title: "RISE MNCH-N Project",
    category: "Health and Nutrition",
    years: "2025–2026 (latest report)",
    locations: "Bonga cluster: Decha, Chena, Metu, Ale, Alge Sachi, and Bonga Town",
    summary: "Strengthens maternal, newborn, and child health and nutrition through household mapping, community health workers, facility support, and referral systems.",
    timeline: [{ year: "2025–2026", details: ["35,428 children were included in household mapping across the Bonga cluster.", "3,027 pregnant women participated in community conferences."] }]
  },
  {
    id: "stepup",
    donors: "Population Services International (PSI), implementing partner",
    title: "STEP UP to Dignified and Fulfilling Work",
    category: "Mainstreaming Cross Cutting Issues",
    years: "2026–2028",
    locations: "Somali Region",
    summary: "A partnership with PSI to support dignified, fulfilling work; the latest annual report records start-up and planning for field implementation.",
    timeline: [{ year: "2025–2026", details: ["Agreement signed with PSI, project staff onboarded, and implementation planning completed.", "The report lists a proposed project period from April 2026 to December 2028."] }]
  },
  {
    id: "emergency",
    donors: "IRC / ECHO (cholera response); Gavi (REACH immunization)",
    title: "Emergency and Relief Program",
    category: "Emergency Responses",
    years: "2023 - Present",
    locations: "Sidama, Benishangul-Gumuz, West Guji (Oromia)",
    summary: "Rapid humanitarian response to cholera outbreaks, conflict displacement, and immunization emergencies in hard-to-reach communities.",
    timeline: [
      { year: "2023–2024", details: [
        "IRC ECHO ERM VII Cholera Response in Sidama: Aleta Wendo, Bona, Dara, Melga and Wendo Genet woredas.",
        "GAVI-REACH: 12,861 Penta-1 infants reached in Benishangul-Gumuz and 12,876 zero-dose children in West Guji.",
        "Maintained 41 cold-chain units and procured 1,770 spare parts."
      ]}
    ]
  },
  {
    id: "peace",
    title: "Peace and Democracy Building",
    category: "Peacebuilding, Democracy and Good Governance",
    years: "2022 - Present",
    locations: "Gedeo Zone, Gurage Zone (SNNPR / Central & South Ethiopia)",
    summary: "Strengthening community accountability, youth participation, and child-rights awareness through social accountability and community engagement.",
    timeline: [
      { year: "2022–2023", details: [
        "NPI EXPAND / Community Score Card: established or revitalized 40 community councils across 40 kebeles.",
        "Reached 5,387 community participants through interface meetings (2,826 females, 2,561 males).",
        "Mobilized ETB 1,060,390 in local resources for health accountability."
      ]},
      { year: "2023–2024", details: [
        "Reached 6,618 men and women with demand-creation activities (103% of target).",
        "Reached 2,430 men through male-partner involvement activities (108% of target)."
      ]}
    ]
  }
];

const reportsData = [
  { year: "2025–2026", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2025-2026.pdf" },
  { year: "2024–2025", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2024-2025.pdf" },
  { year: "2023–2024", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2023-2024.pdf" },
  { year: "2022–2023", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2022-2023.pdf" },
  { year: "2020–2021", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2020-2021.pdf" },
  { year: "2018–2019", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2018-2019.pdf" },
  { year: "2014–2015", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2014-2015.pdf" },
  { year: "2012–2013", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2012-2013.pdf" },
  { year: "2011–2012", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2011-2012.pdf" },
  { year: "2009–2010", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2009-2010.pdf" },
  { year: "2008–2009", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2008-2009.pdf" },
  { year: "2007–2008", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2007-2008.pdf" },
  { year: "2018 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2018-EC.pdf" },
  { year: "2017 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2017-EC.pdf" },
  { year: "2016 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2016-EC.pdf" },
  { year: "2015 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2015-EC.pdf" },
  { year: "2014 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2014-EC.pdf" },
  { year: "2013 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2013-EC.pdf" },
  { year: "2012 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2012-EC.pdf" },
  { year: "2011 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2011-EC.pdf" },
  { year: "2010 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2010-EC.pdf" },
  { year: "2009 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2009-EC.pdf" },
  { year: "2008 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2008-EC.pdf" },
  { year: "2007 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2007-EC.pdf" },
  { year: "2006 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2006-EC.pdf" },
  { year: "2005 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2005-EC.pdf" },
  { year: "2004 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2004-EC.pdf" },
  { year: "2003 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2003-EC.pdf" },
  { year: "2002 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2002-EC.pdf" },
  { year: "2001 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2001-EC.pdf" }
];

const achievementsData = [
  { title: 'Delivering vaccines to hard-to-reach communities', period: '2023–2024 · GAVI-REACH', description: 'Vaccine supplies were transported by boat to support immunization outreach in remote communities.', image: 'images/vaccine-supplies-boat.jpg', alt: 'Field teams load vaccine supplies into a boat for outreach delivery.' },
  { title: '12,876 zero-dose children reached', period: '2023–2024 · GAVI-REACH', description: 'GAVI-REACH outreach teams reached zero-dose children in West Guji.', image: 'images/achievement-immunization-outreach.jpeg', alt: 'A health worker vaccinates a child during a GAVI-REACH community outreach session.' },
  { title: '35,428 children included in health mapping', period: '2025–2026 · RISE MNCH-N', description: 'RISE MNCH-N household mapping covered children across the Bonga cluster.', image: 'images/rise-mnch.jpg', alt: 'A health worker measures a child during a household visit.' },
  { title: '920 km of vetiver hedges planted', period: '2009–2010 · Soil and water conservation', description: 'CVDA reports 920 km of vetiver hedges planted for soil and water conservation.', image: 'images/vetiver-hedges.jpg', alt: 'Community members work together to restore a hillside.' },
  { title: '3,901 nutrition participants graduated', period: '2020–2021 · Enhanced Community Conversation', description: 'Participants completed community learning sessions focused on maternal and child nutrition.', image: 'images/achievement-nutrition-dialogue.jpg', alt: 'Participants gather for a facilitated discussion.' },
  { title: '12,392 children attended reading camps', period: '2020–2021 · READ II', description: 'READ II reading camps served children in grades 1–4 across Sidama.', image: 'images/achievement-reading-camp.jpg', alt: 'Children read books on colorful mats with a reading camp facilitator.' },
  { title: '2,072 female sex workers reached through peer learning', period: '2022–2023 · MULU Key and Priority Population', description: 'MULU KP reported 2,072 female sex workers reached through peer learning in 2022–2023.', image: 'images/women-enterprise-salon.jpg', alt: 'A woman works in a local hairdressing business.' },
  { title: '8 km of terraces built in the Muger catchment', period: '2011–2013 · Watershed management', description: 'The Sida and SLUF-supported project built soil and stone terraces to stabilize slopes and protect farmland in West Shewa.', image: 'images/muger-watershed-cover.jpg', alt: 'A field team walks through the restored Muger watershed landscape.' }
];
