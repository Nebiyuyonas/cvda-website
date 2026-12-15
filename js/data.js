const projectsData = [
  {
    id: "hiv",
    title: "Reproductive and Primary Health Program",
    category: "HIV/AIDS",
    years: "2005 - Present",
    locations: "Addis Ababa (Gullele), Hawassa (Sidama), Afar (Chifra), Dilla, Sodo",
    summary: "HIV prevention and care, sexual and reproductive health, maternal and child health, and nutrition services delivered with communities and health facilities. The MULU and MULU KP work includes female sex workers and other key and priority populations.",
    timeline: [
      { year: "2025–2026", details: [
        "FFHPCT Gullele: 382 index HIV tests (44 positive), 397 self-tests, 185 OVC enrolled (100% of target).",
        "FFHPCT Hawassa: 333 non-spousal index tests (64 positive), 331 OVC enrolled (93% of target)."
      ]},
      { year: "2012–2013", details: [
        "FFHPCT and USAID HIV care and treatment portfolio active in Gullele, Hawassa, Dilla, and Sodo.",
        "Nutrition services integrated under Growth Through Nutrition and USAID primary health programs."
      ]},
      { year: "2008–2009", details: [
        "HIV prevention on the Blue Nile–Guba road corridor: 5,000 road construction workers and corridor communities reached.",
        "Referral linkages established between beneficiaries and local health centers."
      ]}
    ]
  },
  {
    id: "wash",
    title: "Water Supply, Sanitation and Hygiene (WASH)",
    category: "WASH",
    years: "2009 - 2019",
    locations: "Afar (Zone 3, Gewane, Gelalo), Oromia",
    summary: "Improving clean water access, sanitation facilities, and hygiene behaviour in pastoralist and rural communities.",
    timeline: [
      { year: "2016–2017", details: ["WASH promotion in Gewane and Gelalo (Afar Zone 3)."] },
      { year: "2008–2009", details: [
        "Three spring-water sites developed benefiting 126 households (599 people).",
        "Community water-point and hygiene awareness activities."
      ]}
    ]
  },
  {
    id: "livelihoods",
    title: "Livelihood Diversification Program",
    category: "Livelihoods",
    years: "2007 - Present",
    locations: "Addis Ababa (Gulele, Dil Betegel, Shero Meda), Oromia (Ada Berga, Muger), Hawassa, Somali Region",
    summary: "Empowering destitute women, PLWHA, and vulnerable youth through urban gardening, poultry, savings groups, and income-generating activities.",
    timeline: [
      { year: "2025–2026", details: [
        "STEP UP to Dignified and Fulfilling Work: start-up phase launched in the Somali Region with PSI.",
        "32 VSLA groups established with 460 members; ETB 2,917,080 mobilized for economic strengthening."
      ]},
      { year: "2022–2023", details: [
        "32 VSLA groups with 460 members active.",
        "ETB 2,917,080 mobilized (148% of target)."
      ]},
      { year: "2007–2008", details: [
        "Urban garden for 200 OVC at Dil Betegel School.",
        "IGA support for 25 PLWHA with 2,000 birr starting capital.",
        "Poultry projects for 30 and 16 destitute women.",
        "1.5 hectares of degraded land in Ada Berga converted to drip-irrigated organic gardens."
      ]}
    ]
  },
  {
    id: "education",
    title: "Education Program",
    category: "Education",
    years: "2018 - 2021",
    locations: "Sidama Region",
    summary: "Improving children's reading proficiency through community reading camps and volunteer literacy leadership.",
    timeline: [
      { year: "2020–2021", details: [
        "Reopened 190 community reading camps.",
        "Trained 1,104 volunteer Community Literacy Leaders.",
        "Trained 276 mother-tongue teachers."
      ]}
    ]
  },
  {
    id: "rise",
    title: "RISE MNCH-N Project",
    category: "Nutrition",
    years: "2025–2026 (latest report)",
    locations: "Bonga cluster: Decha, Chena, Metu, Ale, Alge Sachi, and Bonga Town",
    summary: "Strengthens maternal, newborn, and child health and nutrition through household mapping, community health workers, facility support, and referral systems.",
    timeline: [{ year: "2025–2026", details: ["35,428 children were included in household mapping across the Bonga cluster.", "3,027 pregnant women participated in community conferences."] }]
  },
  {
    id: "stepup",
    title: "STEP UP to Dignified and Fulfilling Work",
    category: "Livelihoods",
    years: "2026–2028",
    locations: "Somali Region",
    summary: "A partnership with PSI to support dignified, fulfilling work; the latest annual report records start-up and planning for field implementation.",
    timeline: [{ year: "2025–2026", details: ["Agreement signed with PSI, project staff onboarded, and implementation planning completed.", "The report lists a proposed project period from April 2026 to December 2028."] }]
  },
  {
    id: "emergency",
    title: "Emergency and Relief Program",
    category: "Immunization",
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
    category: "Education",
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
  { title: '12,876 zero-dose children reached', period: '2023–2024 · GAVI-REACH', description: 'GAVI-REACH outreach teams reached zero-dose children in West Guji.', image: 'images/achievement-immunization-outreach.jpeg', alt: 'A health worker vaccinates a child during a GAVI-REACH community outreach session.' },
  { title: '35,428 children included in health mapping', period: '2025–2026 · RISE MNCH-N', description: 'RISE MNCH-N household mapping covered children across the Bonga cluster.', image: 'images/rise-mnch.jpg', alt: 'A health worker measures a child during a household visit.' },
  { title: '920 km of vetiver hedges planted', period: '2009–2010 · Soil and water conservation', description: 'CVDA reports 920 km of vetiver hedges planted for soil and water conservation.', image: 'images/vetiver-hedges.jpg', alt: 'Community members work together to restore a hillside.' },
  { title: '3,901 nutrition participants graduated', period: '2020–2021 · Enhanced Community Conversation', description: '3,901 participants graduated from Enhanced Community Conversation activities.', image: 'images/achievement-nutrition-session.png', alt: 'Community members take part in a nutrition discussion.' },
  { title: '12,392 children attended reading camps', period: '2020–2021 · READ II', description: 'READ II reading camps served children in grades 1–4 across Sidama.', image: 'images/achievement-literacy-club.png', alt: 'Children take part in a classroom lesson.' },
  { title: '2,072 female sex workers reached through peer learning', period: '2022–2023 · MULU Key and Priority Population', description: 'MULU KP reported 2,072 female sex workers reached through peer learning in 2022–2023.', image: 'images/women-enterprise-salon.jpg', alt: 'A woman works in a local hairdressing business.' }
];
