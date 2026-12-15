const projectsData = [
  { id: "hiv", title: "HIV/AIDS Prevention & OVC Support", category: "Health", years: "2005 - Present", locations: "Addis Ababa, Sidama, Benishangul-Gumuz", summary: "Evolving from road-corridor interventions to comprehensive community epidemic control.", timeline: [
    { year: "2025–2026", details: ["Tested 418 contacts, identifying 69 positive clients.", "Achieved 99.4% viral load suppression among children."] },
    { year: "2012–2013", details: ["Distributed 238,207 condoms along the South East Corridor.", "Trained 196 peer educators for MARPs."] },
    { year: "2008–2009", details: ["Targeted 5,000 road construction workers along the Blue Nile-Guba road.", "Established referral linkages between beneficiaries and local health centers."] }
  ]},
  { id: "environment", title: "Environment & Watershed Management", category: "Environment", years: "2005 - 2013", locations: "Oromia (Ada Berga, Muger River)", summary: "Rehabilitating degraded land and improving food security through climate-smart agriculture.", timeline: [
    { year: "2009–2010", details: ["Planted 920 km of vetiver hedges for soil conservation.", "Enclosed 8 hectares of degraded land."] },
    { year: "2008–2009", details: ["Converted 1.5 hectares of degraded land into drip-irrigated organic gardens for 200 women."] }
  ]},
  { id: "education", title: "Education & Literacy (READ II)", category: "Education", years: "2018 - 2021", locations: "Sidama Region", summary: "Improving children's reading proficiency through community reading camps.", timeline: [
    { year: "2020–2021", details: ["Reopened 190 community reading camps.", "Trained 1,104 volunteer Community Literacy Leaders."] }
  ]},
  { id: "nutrition", title: "Nutrition & Food Security", category: "Nutrition", years: "2010 - Present", locations: "Oromia, Sidama, SNNPR", summary: "Preventing undernutrition and monitoring food assistance for humanitarian response.", timeline: [
    { year: "2024–2025", details: ["Monitored 593 TSFP sites and completed 944 VfT checklists for WFP."] },
    { year: "2020–2021", details: ["Graduated 3,901 participants from Enhanced Community Conversation sessions."] }
  ]},
  { id: "livelihoods", title: "Livelihoods & Women's Empowerment", category: "Livelihoods", years: "2005 - Present", locations: "Addis Ababa, Oromia, Somali", summary: "Empowering destitute women and vulnerable youth through savings groups and economic strengthening.", timeline: [
    { year: "2025–2026", details: ["Launched STEP UP program in the Somali Region for dignified work."] },
    { year: "2022–2023", details: ["Established 32 VSLA groups with 460 members.", "Mobilized ETB 2,917,080 for economic strengthening."] },
    { year: "2007–2008", details: ["Provided 25 PLWHA with 2,000 birr in starting capital for small businesses."] }
  ]},
  { id: "wash", title: "WaSH (Water, Sanitation & Hygiene)", category: "WaSH", years: "2009 - 2019", locations: "Afar (Zone 3), Oromia", summary: "Improved access to clean water, sanitation, and hygiene in pastoralist and rural communities.", timeline: [
    { year: "2009–2010", details: ["WASH promotion in Gewane and Gelalo (Afar Zone 3)."] },
    { year: "2002–2003", details: ["Developed three spring-water sites benefiting 126 households (599 people)."] }
  ]}
];

const reportsData = [
  { year: "2025–2026", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2025-2026.pdf" },
  { year: "2024–2025", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2024-2025.pdf" },
  { year: "2023–2024", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2023-2024.pdf" },
  { year: "2022–2023", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2022-2023.pdf" },
  { year: "2021–2022", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2021-2022.pdf" },
  { year: "2020–2021", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2020-2021.pdf" },
  { year: "2019–2020", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2019-2020.pdf" },
  { year: "2018–2019", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2018-2019.pdf" },
  { year: "2017–2018", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2017-2018.pdf" },
  { year: "2016–2017", type: "Annual Report", size: "PDF", link: "reports/annual/CVDA-Annual-2016-2017.pdf" },
  { year: "2018 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2018-EC.pdf" },
  { year: "2017 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2017-EC.pdf" },
  { year: "2016 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2016-EC.pdf" },
  { year: "2015 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2015-EC.pdf" },
  { year: "2014 EC", type: "Audit Report", size: "PDF", link: "reports/audit/CVDA-Audit-2014-EC.pdf" }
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