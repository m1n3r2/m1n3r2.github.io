const PORTFOLIO = {
  profile: {
    name: 'Tamás Pardy',
    role: 'Assistant Professor · Deeptech founder · Biomedical engineer',
    location: 'Tallinn, Estonia · Budapest, Hungary',
    eyebrow: 'Engineering biotech instrumentation for more accessible laboratories',
    intro: 'I am a biomedical engineer, researcher and educator working at the intersection of droplet microfluidics, medical devices and intelligent instrumentation. My goal is to democratize lab-grade biotech automation.',
    focus: [
      'Scalable electronic instrumentation for droplet biotech workflows',
      'Biodegradable electronics for single-use medical devices',
      'Electrospinning process control and quality assessment'
    ],
    quote: 'Biotech in droplets, for every lab.'
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/tamás-p-628a2228',
    github: 'https://github.com/m1n3r2',
    orcid: 'https://orcid.org/0000-0003-1360-4201',
    etis: 'https://www.etis.ee/CV/Tamas_Pardy/eng/',
    research: 'https://droplets.taltech.ee',
    company: 'https://www.cogniflow.eu',
    notion: 'https://pardynova-engineering.notion.site/?source=copy_link'
  },
  metrics: [
    { value: '10+', label: 'years in engineering, research and education' },
    { value: '26', label: 'unique publications in the current record' },
    { value: '7 + 6', label: 'completed PhD and MSc theses supervised' },
    { value: '€2.3M+', label: 'selected project funding led or technically coordinated' }
  ],
  projects: [
    {
      venture: 'cogniflow',
      title: 'DROPLETFACTORY',
      subtitle: 'Fast, Accessible Droplet-Assisted Design of Novel Cell Factories',
      period: '2026–2028',
      status: 'In progress',
      category: 'Droplet microfluidics',
      type: 'Spin-off company project',
      role: 'PI · coordinator · system integration and customer validation',
      funding: '€423,577.83 · Horizon Europe EIC Pre-Accelerator · GA 101310083',
      summary: 'Preparing CogniFlow’s droplet-microfluidics platform for market entry by integrating encapsulation, readout and sorting, then validating the system at customer sites.',
      outcomes: 'The project strengthens product usability, intellectual property, regulatory and investment readiness for a TalTech spin-off founded by Pardy, Jõemaa, Bartkova and Scheler.',
      link: 'https://www.cogniflow.eu'
    },
    {
      title: 'CogniFlow®-Cyte PRO',
      subtitle: 'Usability enhancement of a droplet-based bioanalytical platform',
      period: '2025–2026',
      status: 'TalTech project',
      category: 'Droplet microfluidics',
      type: 'TalTech project',
      role: 'Principal investigator · platform usability and system integration',
      funding: '€75,000 · Riigi Tugiteenuste Keskus · TFA25102',
      summary: 'Improves the usability of the CogniFlow®-Cyte droplet-based bioanalytical platform for highly automated flow cytometry workflows.',
      outcomes: 'A TalTech project connecting research instrumentation, validation and a route toward practical customer use.',
      link: 'https://taltech-droplets.notion.site/CogniFlow-Cyte-PRO-usability-enhancement-of-the-droplet-based-bioanalytical-platform-3088897c1770802eb5fdc43a54dcb9af?source=copy_link'
    },
    {
      title: 'PSG897 · Cogni-E-spin',
      subtitle: 'Cognitronic electrospinning system for automated nanofiber quality control',
      period: '2024–2028',
      status: 'Research project',
      category: 'Electrospinning',
      type: 'Estonian Research Council starting grant',
      role: 'PI',
      funding: '€351,000 · Estonian Research Council · PSG897',
      summary: 'Combines process instrumentation, imaging and machine learning to relate electrospinning parameters to nanofiber morphology and product quality.',
      outcomes: 'The work produced an open electrospinning dataset, inverse-design research and the Cogni-e-Spin technology path.',
      link: 'https://taltech-droplets.notion.site/PSG897-Cogni-E-spin-Cognitronic-Electrospinning-System-for-Automated-Quality-Control-of-Nanofiber--3078897c17708056bac3f7229cc89a0c?source=copy_link'
    },
    {
      title: '3D-BRICKS',
      subtitle: '3D Biofabricated high-performance DNA–carbon nanotube digital electronics',
      period: '2023–2026',
      status: 'Completed project',
      category: 'Droplet microfluidics',
      type: 'Horizon Europe collaborative project',
      role: 'TalTech PI · electronics and biofabrication work',
      funding: 'Grant agreement 101099125 · TalTech share €0.5M',
      summary: 'Develops three-dimensional biofabricated electronic structures using DNA and carbon nanotube materials for new classes of digital and biomedical devices.',
      outcomes: 'The project extends the portfolio from fluidic automation toward biointegrated and sustainable electronics.',
      link: 'https://3d-bricks.eu'
    },
    {
      title: 'CogniFlow-Cyte',
      subtitle: 'Cognitronic Lab-on-a-Chip System for Highly Automated Flow Cytometry',
      period: '2020–2024',
      status: 'Completed research project',
      category: 'Droplet microfluidics',
      type: 'TalTech research project · PRG620',
      role: 'Technical lead · platform architecture and system integration',
      funding: '€1,311,375 · Estonian Research Council · PRG620',
      summary: 'Developed a cognitronic lab-on-a-chip system for highly automated flow cytometry, combining droplet generation, imaging, control and data analysis.',
      outcomes: 'The research platform became the technical foundation for later CogniFlow instrumentation and spin-off development.',
      link: 'https://taltech-droplets.notion.site/PRG620-CogniFlow-Cyte-Cognitronic-Lab-on-a-Chip-System-for-Highly-Automated-Flow-Cytometry-3078897c177080c98cbcf70cf33444c8?source=copy_link'
    },
    {
      venture: 'selfdiagnostics',
      title: 'Multitest pocket PCR',
      subtitle: 'Portable molecular diagnostics instrumentation',
      period: '2014–2024',
      status: 'Released medical-device work',
      category: 'Diagnostics',
      type: 'Selfdiagnostics Deutschland GmbH',
      role: 'Medical device engineer · senior/lead engineer',
      summary: 'Designed and released electronics, thermal control, enclosure, microfluidics and user-safety elements for a handheld PCR platform.',
      outcomes: 'Supported design verification, certification and technical customer-facing work for a portable point-of-care system.',
      link: 'https://selfdiagnostics.eu/rapid-pcr-covid-multitest/'
    }
  ],
  ventures: [
    {
      id: 'cogniflow',
      name: 'CogniFlow',
      role: 'Co-founder · CEO',
      period: '2025–present',
      line: 'TalTech spin-off turning droplet biotech into automated, accessible instruments.',
      points: ['Droplet generation, imaging and sorting platform', 'CogniFlow-Drop and CogniFlow-Cyte product lines', 'EIC Pre-Accelerator funded market entry'],
      link: 'https://www.cogniflow.eu'
    },
    {
      id: 'selfdiagnostics',
      name: 'Selfdiagnostics',
      role: 'Medical device engineer → Senior engineer',
      period: '2014–2025',
      line: 'Handheld molecular diagnostics, from first prototype to certified device.',
      points: ['Electronics, thermal control, enclosure, microfluidics', 'Design verification and certification', 'Multitest pocket PCR platform'],
      link: 'https://selfdiagnostics.eu/rapid-pcr-covid-multitest/'
    }
  ],
  publications: [
    { year: 2026, type: 'Journal', title: 'Cogni-e-SpinDB 1.0: Open Dataset of Electrospinning Parameter Configurations and Resultant Nanofiber Morphologies', venue: 'Scientific Data', authors: 'Mahdian, Stummer, Sepsik, Ender, Balogh-Weiser, Pardy', doi: '10.1038/s41597-025-06520-5' },
    { year: 2026, type: 'Journal', title: 'Optical Tweezers in Emulsion Research: Principles, Advances, and Prospects', venue: 'Langmuir', authors: 'Ma, Jin, Shang, Pardy, Scheler, Bartkova, Cojoc, Garoli, Jin', doi: '10.1021/acs.langmuir.5c05654' },
    { year: 2026, type: 'Journal', title: 'A surrogate-based inverse design framework for targeted diameter control of electrospun nanofibers', venue: 'Scientific Reports', authors: 'Mahdian, Ender, Pardy', doi: '10.1038/s41598-026-40692-3' },
    { year: 2025, type: 'Journal', title: 'Lightweight CNN-based Microfluidic Droplet Classification for Portable Imaging Flow Cytometry', venue: 'Proceedings of the Estonian Academy of Sciences', authors: 'Afrin, Le Moullec, Pardy, Rang', doi: '10.3176/proc.2025.2S.05' },
    { year: 2025, type: 'Journal', title: 'Three-dimensional finite element modelling of chemical environment in droplet-based microfluidic systems for drug therapy applications', venue: 'Physics of Fluids', authors: 'Szomor, Gyimah, Pardy, Fürjes', doi: '10.1063/5.0275809' },
    { year: 2025, type: 'Conference', title: 'CNN-Transformer Hybrid Model Towards Automated Droplet Image Quality Assessment of Portable Imaging Flow Cytometer', venue: 'IEEE EUROCON 2025', authors: 'Afrin, Ezechukwu, Le Moullec, Pardy, Rang, Koel', doi: '10.1109/EUROCON64445.2025.11073334' },
    { year: 2025, type: 'Conference', title: 'A novel high-speed camera system for capturing microfluidic droplets', venue: 'SSI 2025', authors: 'Rütter, Pärnamets, Pardy, Koel, Scheler, Rang', doi: '10.1109/SSI65953.2025.11107215' },
    { year: 2024, type: 'Journal', title: 'Embedded blur-free single-image acquisition pipeline for droplet microfluidic imaging flow cytometry (IFC)', venue: 'IEEE Access', authors: 'Afrin, Pärnamets, Le Moullec, Udal, Koel, Pardy, Rang', doi: '10.1109/ACCESS.2024.3421637' },
    { year: 2024, type: 'Conference', title: 'Modular, dual-tone piezoelectric micropump driver for low-cost, portable droplet generation', venue: 'BEC 2024', authors: 'Jõemaa, Pardy', doi: '10.1109/BEC61458.2024.10737948' },
    { year: 2024, type: 'Conference', title: 'Microfluidic Droplet Classification through Tuned Convolutional Neural Network on a Resource Constrained Platform', venue: 'BEC 2024', authors: 'Afrin, Le Moullec, Pardy', doi: '10.1109/BEC61458.2024.10737958' },
    { year: 2024, type: 'Conference', title: 'Co-Design of a Wireless Networked Control System for Reliability and Resource-Efficiency', venue: 'BEC 2024', authors: 'Ashraf, Le Moullec, Pardy, Rang', doi: '10.1109/BEC61458.2024.10737965' },
    { year: 2024, type: 'Conference', title: '3D Finite Element Modelling of Mixing Phenomena in Droplet-based Microfluidic Systems', venue: 'BEC 2024', authors: 'Szomor, Gyimah, Fürjes, Pardy', doi: '10.1109/BEC61458.2024.10737975' },
    { year: 2023, type: 'Journal', title: 'Design of Cyber Bio-analytical Physical Systems: Formal methods, architectures, and multi-system interaction strategies', venue: 'Microprocessors and Microsystems', authors: 'Ashraf, Le Moullec, Pardy, Rang', doi: '10.1016/j.micpro.2023.104780' },
    { year: 2023, type: 'Journal', title: 'Deep reinforcement learning-based digital twin for droplet microfluidics control', venue: 'Physics of Fluids', authors: 'Gyimah, Scheler, Rang, Pardy', doi: '10.1063/5.0159981' },
    { year: 2023, type: 'Journal', title: 'CogniFlow-Drop: Integrated modular system for automated generation of droplets in microfluidic applications', venue: 'IEEE Access', authors: 'Jõemaa, Gyimah, Ashraf, Pärnamets, Zaft, Scheler, Rang, Pardy', doi: '10.1109/ACCESS.2023.3316726' },
    { year: 2022, type: 'Journal', title: 'Joint Optimization via Deep Reinforcement Learning in Wireless Networked Controlled Systems', venue: 'IEEE Access', authors: 'Ashraf, Le Moullec, Pardy, Rang', doi: '10.1109/ACCESS.2022.3185244' },
    { year: 2022, type: 'Conference', title: 'PID Controller Tuning Optimization Using Genetic Algorithm for Droplet Size Control in Microfluidics', venue: 'BEC 2022', authors: 'Gyimah, Jõemaa, Pärnamets, Scheler, Rang, Pardy', doi: '10.1109/BEC56180.2022.9935596' },
    { year: 2022, type: 'Conference', title: 'Open Source Hardware Cost-Effective Imaging Sensors for High-Throughput Droplet Microfluidic Systems', venue: 'Electronics 2022', authors: 'Pärnamets, Koel, Pardy, Rang', doi: '10.1109/IEEECONF55059.2022.9810383' },
    { year: 2022, type: 'Conference', title: 'Low-cost, portable dual-channel pressure pump for droplet microfluidics', venue: 'MIPRO 2022', authors: 'Jõemaa, Grosberg, Rang, Pardy', doi: '10.1109/MIPRO55190.2022.9803371' },
    { year: 2022, type: 'Conference', title: 'Digital twin for controlled generation of water-in-oil microdroplets with required size', venue: 'EuroSimE 2022', authors: 'Pardy, Scheler, Gyimah, Rang', doi: '10.1109/EuroSimE54907.2022.9758876' },
    { year: 2021, type: 'Journal', title: 'Optical Detection Methods for High-Throughput Fluorescent Droplet Microflow Cytometry', venue: 'Micromachines', authors: 'Pärnamets, Pardy, Koel, Rang, Scheler, Le Moullec, Afrin', doi: '10.3390/mi12030345' },
    { year: 2021, type: 'Journal', title: 'Can 3D Printing Bring Droplet Microfluidics to Every Lab?—A Systematic Review', venue: 'Micromachines', authors: 'Gyimah, Scheler, Rang, Pardy', doi: '10.3390/mi12030339' },
    { year: 2021, type: 'Conference', title: 'Model-based System Architecture for Event-triggered Wireless Control of Bio-analytical Devices', venue: 'DSD 2021', authors: 'Ashraf, Le Moullec, Pardy, Rang', doi: '10.1109/DSD53832.2021.00076' },
    { year: 2021, type: 'Conference', title: 'Decentralized Distributed Data Structure for Bioanalytical Laboratory Setups', venue: 'womENcourage 2021', authors: 'Ashraf, Pardy, Le Moullec', doi: null },
    { year: 2020, type: 'Journal', title: 'Polymer Nanofiber Deposition in Lab-on-a-Chip Devices By Electrospinning', venue: 'BEC 2020', authors: 'Pardy, Jõemaa, Rang, Ender, Hegedűs, Weiser', doi: '10.1109/BEC49624.2020.9277494' },
    { year: 2020, type: 'Conference', title: 'Development of Automated Detection and Wireless Reporting for a Handheld Point-of-Care Test', venue: 'BEC 2020', authors: 'Pardy, Filograno, Baumann, Rang', doi: '10.1109/BEC49624.2020.9276773' }
  ],
  publicationSourceCounts: { conferenceRows: 15, journalRows: 13, normalizedUniqueRecords: 26 },
  experience: [
    { period: '2025–present', title: 'Assistant Professor', organization: 'Tallinn University of Technology', detail: 'Research, education and supervision in electronics, biotechnology instrumentation and medical devices.' },
    { period: '2025–present', title: 'CEO', organization: 'CogniFlow OÜ', detail: 'Leading the TalTech spin-off commercializing droplet biotechnology instrumentation; coordinating product development and platform architecture.' },
    { period: '2021–2025', title: 'Senior Researcher', organization: 'Tallinn University of Technology', detail: 'Built an independent research direction, led funded work and supervised theses across electronics and biotechnology.' },
    { period: '2019–present', title: 'Visiting Researcher · Guest Lecturer', organization: 'Budapest University of Technology and Economics', detail: 'Launched and teaches the medical-device development course BMEVIEEAV18; supervises MSc work.' },
    { period: '2018–2021', title: 'Researcher', organization: 'Tallinn University of Technology', detail: 'Worked on PRG620, Lab-on-a-Chip and cognitronics teaching, with research in microfluidics and embedded instrumentation.' },
    { period: '2014–2018', title: 'PhD Student', organization: 'Tallinn University of Technology', detail: 'Doctoral research on microheating solutions for molecular diagnostics devices; graduated summa cum laude.' },
    { period: '2021–2025', title: 'Senior Engineer', organization: 'Selfdiagnostics Deutschland GmbH', detail: 'Advanced electronics, thermal engineering and product development for handheld molecular diagnostics.' },
    { period: '2014–2021', title: 'Medical Device Engineer', organization: 'Selfdiagnostics Deutschland GmbH', detail: 'Developed integrated microheating, enclosure, circuit, microfluidics and user-safety elements for NINAAT devices.' },
    { period: '2020–2022', title: 'CEO', organization: 'Fiberty OÜ', detail: 'Led the DigiFed ATMAN project and developed the electrospinning technology path.' },
    { period: '2013', title: 'Application Engineer', organization: 'HRX Central European Kft', detail: 'Technical customer support and application-facing engineering.' }
  ],
  education: [
    { period: '2014–2018', degree: 'PhD, Electronics and Telecommunication', organization: 'Tallinn University of Technology', detail: 'Thesis: Microheating Solution for Molecular Diagnostics Devices · grade 5, summa cum laude.' },
    { period: '2012–2014', degree: 'MSc, Info-Bionics Engineering', organization: 'Pázmány Péter Catholic University', detail: 'Thesis: Development of a silicon-based digital microfluidics system for sample preparation tasks · grade 5.' }
  ],
  service: [
    { period: '2026–present', role: 'Committee member', organization: 'IEEE ED Biomedical Devices and Technologies Ad Hoc Committee' },
    { period: '2025–present', role: 'Chair', organization: 'IEEE Estonia Section joint chapter IM / ED / EMB' },
    { period: '2025–present', role: 'Member', organization: 'IEEE EMBS Young Professionals Committee' },
    { period: '2025–present', role: 'Chair', organization: 'Thomas Johann Seebeck Electronics Club local group' },
    { period: '2022–present', role: 'Steering Committee member', organization: 'IEEE Baltic Electronics Conference (BEC)' },
    { period: '2018–2020', role: 'Program Committee member', organization: 'IEEE Baltic Electronics Conference (BEC)' },
    { period: '2020–present', role: 'Senior Member', organization: 'IEEE' },
    { period: '2019–present', role: 'Reviewer and topic editor', organization: 'Biosensors, Micromachines, Sensors, PLOS One, Physics of Fluids, Biomedical Signal Processing and Control, and Functional Adsorbents' }
  ],
  teaching: [
    { title: 'IEE1860 BioMEMS', organization: 'TalTech', detail: 'Since 2021 · Main lecturer and course designer; awarded the Estonian E-Course Quality Label in 2023.' },
    { title: 'BMEVIEEAV18 Development and production of medical devices', organization: 'BME', detail: 'Since 2023 · Course creator and guest lecturer for the electrical engineering MSc programme.' },
    { title: 'VIEEM164 IC&MEMS Design', organization: 'BME', detail: 'Since 2019 · MSc course in the Smart Systems Integration Plus Erasmus Mundus programme.' },
    { title: 'IEE1570 Cognitronics', organization: 'TalTech', detail: 'Since 2019 · MSc course in the Communicative Electronics programme.' },
    { title: 'IEE1520 Electronics System Design', organization: 'TalTech', detail: '2019 · MSc course in the Communicative Electronics programme.' },
    { title: 'IEE0720 Lab-on-a-Chip', organization: 'TalTech', detail: '2017–2020 · MSc course in the Communicative Electronics programme.' },
    { title: 'Smart Systems Integration Summer School', organization: 'BME', detail: 'Guest lectures each August since 2019 in Balatonvilágos, Hungary.' }
  ],
  supervision: [
    { status: 'Current PhD', name: 'Veiko Rütter', detail: 'User-friendly lab automation technologies for spectrographic analysis · co-supervisor' },
    { status: 'Current PhD', name: 'Mehrab Mahdian', detail: 'Cogni-E-spin: Cognitronic Electrospinning System for Automated Quality Control of Nanofiber Product · supervisor' },
    { status: 'Current PhD', name: 'Anum Afroz', detail: 'Sustainable and Green Electronics for Biotechnology Instrumentation · supervisor' },
    { status: 'Completed PhD', name: 'Udayan Sunil Patankar · Fariha Afrin · Kanwal Ashraf · Rauno Jõemaa · Nafisat Gyimah · Kaiser Pärnamets · Mehadi Hasan Ziko', detail: 'Seven doctoral dissertations supervised to completion between 2021 and 2025.' },
    { status: 'Completed MSc', name: 'Rudolf Põldma · Prabatama Nicky Andre · Mhiri Houssemeddine · Martin Grosberg · Henri Sink · Rauno Jõemaa', detail: 'Six master’s dissertations supervised to completion between 2018 and 2023.' }
  ],
  patents: [
    { title: 'Method and system for processing DNA origami nanostructures based on fluorescence', identifier: 'EP26176479.9', date: 'Priority 05 May 2026', link: 'https://patents.google.com/patent/EP26176479.9' },
    { title: 'Integrated modular multi-tone piezoelectric element driver and method of driving modular multi-tone piezoelectric element driver for pressure generation', identifier: 'P202400014', date: 'Priority 08 Aug 2024', link: 'https://patents.google.com/patent/EE202400014A1' },
    { title: 'Integrated modular system for automated generation of droplets in microfluidic applications and method thereto', identifier: 'P202300024 · EP4527501A1', date: 'Priority 20 Sep 2023', link: 'https://patents.google.com/patent/EP4527501A1/en' },
    { title: 'Wireless microfluidic dual-channel pressure pump', identifier: 'P202200009', date: 'Priority 20 May 2022', link: 'https://patents.google.com/patent/EE202200009A1' },
    { title: 'Microfluidic test device', identifier: 'WO2018153950A1', date: 'Priority 22 Feb 2017', link: 'https://patents.google.com/patent/WO2018153950A1/en' }
  ],
  awards: [
    { title: 'IT Faculty’s most successful PhD supervisor', issuer: 'Tallinn University of Technology', date: '2026', detail: 'Awarded for the 2025 academic year.' },
    { title: 'Estonian E-Course Quality Label', issuer: 'Eesti Hariduse Kvaliteediagentuur', date: '2023', detail: 'Awarded to IEE1860 Biomedical microelectromechanical systems online course.' },
    { title: 'Euromicro DSD 2021 Special Session Best Paper', issuer: 'Euromicro DSD', date: '2021', detail: 'For Model-based System Architecture for Event-triggered Wireless Control of Bio-analytical Devices.' },
    { title: 'Best research article 2019', issuer: 'TalTech School of Information Technologies', date: '2019', detail: 'For A Survey on the Roles of Communication Technologies in IoT-Based Personalized Healthcare Applications.' }
  ],
  skills: [
    'Droplet microfluidics', 'BioMEMS', 'Medical devices', 'Laboratory automation', 'Embedded systems', 'Electronics', 'Microfluidics', 'Process control', 'Electrospinning', 'Machine learning', 'Digital twins', 'CAD', 'Grant leadership', 'Product certification', 'Technical research', 'Teaching and supervision'
  ],
  fun: {
    title: 'Short stories by AI',
    detail: 'A lighter corner for experiments in storytelling, imagination and the unexpected edges of engineering practice.',
    link: 'https://pardynova-engineering.notion.site/?source=copy_link'
  }
};

if (typeof window !== 'undefined') window.PORTFOLIO = PORTFOLIO;
