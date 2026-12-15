const projectsData = [
  {
    id: "hiv",
    title: "Reproductive and Primary Health Program",
    category: "Reproductive and Primary Health Program",
    years: "2005 - Present",
    locations: "Addis Ababa (Gullele), Hawassa (Sidama), Afar (Chifra), Dilla, Sodo",
    summary: "HIV prevention, maternal and child health, and nutrition services delivered through community-based and health-facility interventions across Ethiopia.",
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
    category: "Water Supply, Sanitation and Hygiene (WASH)",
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
    category: "Livelihood Diversification Program",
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
    category: "Education Program",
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
    id: "emergency",
    title: "Emergency and Relief Program",
    category: "Emergency and Relief Program",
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
    category: "Peace and Democracy Building",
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
  { title: '35,428 Children Reached', description: 'Mapped and supported vulnerable children and pregnant women across the Bonga cluster to improve maternal and child health.', year: '2025–2026', image: 'images/rise-mnch.jpg', alt: 'Health worker checks a child during a household visit in the Bonga cluster.', source: '2025–2026 G.C. Annual Report — maternal and child health mapping.' },
  { title: '190 Reading Camps Reopened', description: 'Reopened community reading camps and trained over 1,100 volunteer leaders to improve childhood literacy in Sidama.', year: '2020–2021', image: 'images/about-education-classroom.jpg', alt: 'Children taking part in a classroom learning activity.', source: 'Achievement reported for 2020–2021; photo from the 2023–2024 G.C. Annual Report.' },
  { title: '920 km of Vetiver Hedges Planted', description: 'Rehabilitated severely degraded land in Oromia through soil conservation and climate-smart agriculture.', year: '2009–2010', image: 'images/vetiver-hedges.jpg', alt: 'Community members working together to restore a hillside.', source: 'Achievement reported for 2009–2010; photo from the 2011–2012 G.C. Annual Report.' },
  { title: '238,207 Condoms Distributed', description: 'Provided HIV prevention and testing for mobile populations along the South East Corridor.', year: '2012–2013', image: 'images/hiv-prevention.jpg', alt: 'Community members take part in an HIV prevention awareness event.', source: '2012–2013 G.C. Annual Report — HIV prevention outreach.' },
  { title: '3,901 Nutrition Participants Graduated', description: 'Graduated community members from Enhanced Community Conversation sessions to prevent undernutrition.', year: '2020–2021', image: 'images/about-nutrition-community.jpg', alt: 'Women gather around food during a community maternal health conference.', source: 'Achievement reported for 2020–2021; photo from the 2025–2026 G.C. Annual Report.', originalImage: true },
  { title: '32 VSLA Groups Established', description: 'Empowered women and vulnerable youth by mobilizing nearly 3 million ETB for economic strengthening.', year: '2022–2023', image: 'images/livelihoods-vsla.jpg', alt: 'CVDA partners meet to discuss community economic opportunities.', source: 'Achievement reported for 2022–2023; photo from the 2023–2024 G.C. Annual Report.' },
  { title: '46 Women Supported Through Poultry Livelihoods', description: 'A household poultry project provided practical training, cages, young chickens, and feed to help women build income and strengthen household food security.', year: '2007–2008', image: 'images/poultry-mother-daughter.jpg', alt: 'A mother and daughter beside their poultry cage with chickens.', source: '2007–2008 G.C. Annual Report — poultry project for 46 women.', originalImage: true }
];