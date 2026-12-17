// All the words on the site live here. Edit this file to update the portfolio.

export const person = {
  firstName: 'Diana',
  lastName: 'Khayenzeli',
  roles: ['Geospatial Computational Scientist', 'Full-Stack Geospatial Developer'],
  lede:
    'I build spatial models and geospatial enterprise systems for agriculture, public health, environmental and climate monitoring, water resources, disaster risk, urban planning, and land administration.',
  base: { label: 'Nairobi, KE', lat: -1.2921, lon: 36.8219 },
  email: 'dianakhayenzeli111@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/diana-khayenzeli-' },
    { label: 'GitHub', href: 'https://github.com/Khayenzel1' },
  ],
}

export const stats = [
  { value: 'First Class', label: 'BSc Geomatic Engineering & GIS' },
  { value: '47', label: 'counties in my national health-access model' },
  { value: '500+', label: 'sites mapped for county addressing' },
  { value: '100+', label: 'land parcels surveyed' },
]

export const about = {
  heading: 'Scientist and developer, in the same person.',
  paragraphs: [
    'I am a geospatial computational scientist and full-stack geospatial developer based in Nairobi.',
    'Today I work in public health analytics, building ecological niche models of where disease vectors can live and turning the results into maps that programme teams can plan with. Before that I spent a year and a half as a geospatial developer, shipping web GIS tools from the map interface down to the data pipelines.',
    'I am also studying for an MSc in Artificial Intelligence, and bringing it into my spatial work: machine learning on earth observation data, and better ways to measure how far a model can be trusted.',
  ],
  pillars: [
    {
      title: 'Spatial modelling',
      text: 'Ecological niche modelling, travel-time and accessibility models, and disease and hazard risk mapping. I care about sampling bias and uncertainty as much as the headline map.',
    },
    {
      title: 'Full-stack geospatial development',
      text: 'Interactive web maps with Vue and MapLibre or OpenLayers, Flask APIs behind them, and PostgreSQL/PostGIS underneath. Drawing tools, layer managers, dashboards and exports.',
    },
    {
      title: 'GeoAI and remote sensing',
      text: 'Satellite, aerial and drone imagery through Google Earth Engine and Python: NDVI monitoring, land cover classification, yield prediction and anomaly detection.',
    },
    {
      title: 'Analysis and cartography',
      text: 'Spatial analysis for decisions: weighted overlays, zonal statistics, intervention maps and thematic mapping in QGIS and ArcGIS Pro, grounded in survey-grade fieldwork.',
    },
  ],
}

// `art` picks the generated illustration in ProjectArt.vue.
// To use a real screenshot instead, put the image in /public/projects and set `image: '/projects/your-file.png'`.
export const projects = [
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture GIS Platform',
    kind: 'Full-stack platform',
    year: '2025 – 2026',
    place: 'Kakamega County',
    art: 'fields',
    image: '/projects/smart-agriculture.png',
    color: '#7fc563',
    summary:
      'A full-stack GIS platform for farms in Kakamega County. Operators draw and manage farm boundaries on the map, then open satellite-derived analytics for any field.',
    highlights: [
      'NDVI trends, stress hotspots and zonal statistics from Google Earth Engine',
      'XGBoost-based yield prediction and crop recommendations',
      'Flood, drought and fire risk scans, with soil, land cover and weather for each field',
    ],
    stack: ['Vue 3', 'MapLibre GL', 'Terra Draw', 'Flask', 'PostgreSQL / PostGIS', 'Google Earth Engine', 'XGBoost'],
    links: [
      { label: 'Live demo', href: 'https://smart-agriculture-farms.vercel.app' },
      { label: 'Frontend code', href: 'https://github.com/Khayenzel1/smart-agriculture-farms' },
      { label: 'Backend code', href: 'https://github.com/Khayenzel1/kakamega-backend-farmers' },
    ],
  },
  {
    id: 'health-access',
    title: 'GeoQuad Health Access',
    kind: 'Spatial model and platform',
    year: '2026',
    place: 'Kenya, national',
    art: 'travel',
    image: '/projects/health-access.png',
    color: '#3ee0b4',
    summary:
      'Who in Kenya can reach a health facility, how long it takes them, and where a new facility would help most. A national travel-time model with a planning tool on top.',
    highlights: [
      'Raster cost-distance on a 1 km national grid, solved with multi-source Dijkstra, the approach WHO’s AccessMod uses',
      'Share of people within 30 minutes, 1 hour and 2 hours of care, ranked by county and constituency',
      'Scenario tool: place proposed facilities and measure how many more people they bring within reach',
    ],
    stack: ['Python', 'NumPy', 'SciPy', 'Flask', 'Vue 3', 'MapLibre GL', 'WorldPop', 'Kenya Master Health Facility List'],
    // Add these once the repositories are public:
    // { label: 'Frontend code', href: 'https://github.com/Khayenzel1/health-tracker-kenya' },
    // { label: 'Backend and model', href: 'https://github.com/Khayenzel1/health-tracker' },
    links: [],
  },
  {
    id: 'air-pollution',
    title: 'Air Pollution Exposure Mapping',
    kind: 'Exposure modelling',
    year: '2024 – 2025',
    place: 'Five major Kenyan cities',
    art: 'exposure',
    image: '/projects/air-pollution.png',
    imageFit: 'contain',
    imageCaption: 'Pipeline output, 2023',
    color: '#de4968',
    summary:
      'How much fine particulate matter do people in Nairobi, Mombasa, Kisumu, Nakuru and Eldoret breathe? An Earth Engine pipeline that maps annual PM2.5 at 1 km and weights it by where people live.',
    highlights: [
      'CAMS surface PM2.5 downscaled from 40 km to 1 km with MODIS MAIAC aerosol optical depth, month by month',
      'Population-weighted exposure from WorldPop: 2.4 to 3.4 times the WHO guideline in every city, highest in Kisumu (16.8 µg/m³) and Nairobi (15.0 µg/m³)',
      'City and national maps, an interactive web map, and residents counted in each WHO interim-target band',
    ],
    stack: ['Google Earth Engine', 'Python', 'NumPy', 'Matplotlib', 'Folium', 'CAMS', 'MODIS MAIAC', 'WorldPop'],
    links: [{ label: 'Code', href: 'https://github.com/Khayenzel1/air-pollution-exposure-kenya' }],
  },
  {
    id: 'cholera-risk',
    title: 'Geospatial Cholera Risk Mapping',
    kind: 'Risk analysis',
    year: '2024 – 2025',
    place: 'Nyanza region',
    art: 'overlay',
    image: '/projects/cholera-risk.png',
    imageFit: 'contain',
    imageCaption: 'Pipeline output',
    color: '#f49a40',
    summary:
      'Where do conditions favour cholera around Lake Victoria? An Earth Engine pipeline that combines nine water, climate, settlement and health-access covariates with AHP weights and tests how much the answer depends on them.',
    highlights: [
      'Lake proximity, flood-prone ground, rivers, rainfall, temperature, population density, night-time lights and walking time to 1,650 health facilities, on a ~550 m grid',
      'AHP weights with a consistency ratio of 0.044, and 1,000 Monte Carlo weight perturbations: seven lakeshore and Kano-plain constituencies stay in the top 10 under every weighting',
      '2.3 million people in high-risk areas, ranked across 42 constituencies, with maps and an interactive web map',
    ],
    stack: ['Google Earth Engine', 'Python', 'AHP', 'Multi-criteria analysis', 'NumPy', 'SciPy', 'Folium'],
    links: [{ label: 'Code', href: 'https://github.com/Khayenzel1/cholera-risk-nyanza' }],
  },
  {
    id: 'land-cover',
    title: 'Land Use / Land Cover Change',
    kind: 'Remote sensing pipeline',
    year: '2026',
    place: 'Nyanza region',
    art: 'landcover',
    image: '/projects/land-cover.png',
    imageFit: 'contain',
    imageCaption: 'Pipeline output',
    color: '#d9b44a',
    summary:
      'How has land in Nyanza changed since 2000? A Google Earth Engine pipeline that classifies 30 m Landsat imagery for 2000, 2010 and 2024 into six land cover classes, then measures what changed and how far the maps can be trusted.',
    highlights: [
      'Harmonised Landsat 5/7/8/9 composites (790 scenes) and a Random Forest per year, trained on ESA WorldCover labels migrated back in time by spectral stability',
      'Accuracy assessed on held-out samples (73% for 2024, 82% with grassland and cropland merged) and compared with Dynamic World',
      'Transition matrices and county statistics: built-up growth around Kisumu and Homa Bay, cropland expansion in Migori, tree cover moving from the highlands to the lowlands',
    ],
    stack: ['Google Earth Engine', 'Python', 'Landsat', 'Random Forest', 'ESA WorldCover', 'NumPy', 'Matplotlib', 'Folium'],
    links: [{ label: 'Code', href: 'https://github.com/Khayenzel1/lulc-change-nyanza' }],
  },
  {
    id: 'school-mapping',
    title: 'School Mapping for HPV Microplanning',
    kind: 'Mapathon',
    year: '2024',
    place: 'Kenya',
    art: 'sites',
    color: '#f4b740',
    summary:
      'Produced health infrastructure maps using QGIS and field data collection tools to support vaccination campaign microplanning and evidence-based health service delivery.',
    highlights: [],
    stack: ['QGIS', 'Field data collection'],
    links: [],
  },
]

// Places shown on the Kenya map. `counties` must match names in src/data/kenya.js.
export const places = {
  nairobi: { label: 'Nairobi', lat: -1.2921, lon: 36.8219, counties: ['Nairobi'], labelDx: 16, labelDy: 6 },
  vihiga: { label: 'Mbale, Vihiga', lat: 0.083, lon: 34.7228, counties: ['Vihiga'], labelDx: 16, labelDy: -30 },
  nyanza: {
    label: 'Nyanza region',
    lat: -0.62,
    lon: 34.52,
    counties: ['Kisumu', 'Siaya', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira'],
    labelDx: 16,
    labelDy: 44,
  },
}

export const experience = [
  {
    id: 'ahadi',
    org: 'Applied Health Analytics for Delivery and Innovation (AHADI)',
    role: 'Assistant Research and Technical Officer, Analytics',
    period: 'Aug 2026 – Present',
    location: 'Nairobi',
    places: ['nairobi'],
    points: [
      'Geospatial and spatial data analysis for public health, integrating environmental, epidemiological and geographic datasets for disease risk assessment and intervention planning.',
      'Ecological niche modelling of vector-borne disease risk across the Middle East and North Africa, including work on occurrence-data bias, model performance and reproducibility.',
      'Interactive web maps of multi-country vector occurrence data, and intervention maps for malaria-related programmes.',
    ],
  },
  {
    id: 'ramani-dev',
    org: 'Ramani Geosystems',
    role: 'Geospatial Developer',
    period: 'Nov 2025 – Jul 2026',
    location: 'Nairobi',
    places: ['nairobi'],
    points: [
      'Designed geospatial data pipelines integrating multi-source spatial datasets for real-time environmental monitoring in web mapping environments.',
      'Built a field track recording and monitoring tool with real-time route analysis and geotagged photo capture.',
      'Developed a layer and scrapbook manager with measurement tools, bulk editing and PDF, image and clipboard map export.',
    ],
  },
  {
    id: 'ramani-intern',
    org: 'Ramani Geosystems',
    role: 'Geospatial Developer, Intern',
    period: 'Feb 2025 – Oct 2025',
    location: 'Nairobi',
    places: ['nairobi'],
    points: [
      'Detected anomalies in sugarcane plantations from NDVI time series, giving evidence for agricultural compliance and resource management.',
      'Remote sensing with satellite, aerial and drone imagery and Google Earth Engine for land use classification, water body delineation and fraud detection.',
      'Developed and maintained a Land Information Management System in Vue 3, Pinia and PrimeVue, plus reusable geospatial plugins for web applications.',
    ],
  },
  {
    id: 'geodev',
    org: 'Geodev (K) Ltd',
    role: 'GIS and Remote Sensing Analyst, Attachee',
    period: 'Jan 2024 – Apr 2024',
    location: 'Nairobi, fieldwork in Nyanza',
    places: ['nairobi', 'nyanza'],
    points: [
      'Geospatial cholera risk analysis in Nyanza, mapping environmental risk factors to identify high-risk transmission zones.',
      'Geological and structural mapping with RTK-GPS and drone imagery for land development in semi-arid regions.',
      'Land use and land cover change analysis and water body delineation with Google Earth Engine and QGIS.',
    ],
  },
  {
    id: 'vihiga',
    org: 'Vihiga GTS Lab, County Government of Vihiga',
    role: 'Geospatial Analyst',
    period: 'Jan 2023 – Apr 2023',
    location: 'Mbale',
    places: ['vihiga'],
    points: [
      'Led the Google Plus Code addressing project, mapping over 500 sites to improve service delivery and water resource tracking.',
      'Took part in subdivision and cadastral surveys for over 100 land parcels, integrating survey data into spatial databases.',
      'Flood-risk mapping and drainage pattern analysis from satellite imagery and field data.',
    ],
  },
]

export const education = [
  {
    award: 'MSc Artificial Intelligence',
    school: 'Open University of Kenya',
    period: 'Sep 2026 – ongoing',
    note: '',
  },
  {
    award: 'BSc Geomatic Engineering and Geospatial Information Systems',
    school: 'Jomo Kenyatta University of Agriculture and Technology',
    period: 'Graduated June 2025',
    note: 'First Class Honours',
  },
]

export const skills = [
  {
    group: 'Ecological and environmental modelling',
    items: ['Ecological niche modelling', 'MaxEnt', 'GLM', 'GAM', 'BRT', 'Cross-validation', 'Uncertainty assessment'],
  },
  {
    group: 'Spatial and public health analytics',
    items: ['Disease and vector risk mapping', 'Spatial accessibility', 'Sampling-bias assessment', 'KDE analysis', 'Environmental covariates'],
  },
  {
    group: 'Data analytics and machine learning',
    items: ['Python', 'R', 'Random Forest', 'SVM', 'XGBoost', 'Classification and regression'],
  },
  {
    group: 'Web and geospatial development',
    items: ['Vue.js', 'JavaScript', 'Flask', 'REST APIs', 'MapLibre', 'OpenLayers', 'Leaflet', 'Dashboards'],
  },
  {
    group: 'Spatial databases',
    items: ['PostgreSQL', 'PostGIS', 'Relational design', 'Spatial SQL'],
  },
  {
    group: 'Remote sensing and survey',
    items: ['Google Earth Engine', 'NDVI', 'Land cover classification', 'Drone imagery', 'RTK-GPS', 'Total Station'],
  },
  {
    group: 'GIS and cartography',
    items: ['QGIS', 'ArcGIS Pro', 'ERDAS Imagine', 'AutoCAD', 'Thematic and intervention mapping'],
  },
]
