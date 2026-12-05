/**
 * ============================================================================
 * Zarif Technology — Site Core, Hero Slides, Services, Industries & IoT Data
 * Modular split data file (assets/js/data-site.js) for Django / Static reuse.
 * ============================================================================
 */

window.ZT_DATA = window.ZT_DATA || {};

window.ZT_DATA.brand = {
  name: 'Zarif Technology',
  tagline: 'Security • Solution • AI & IoT',
  phone: '+880 1515-261010',
  secondaryPhone: '+880 1515-261010',
  landline: '+880 0-00000000',
  email: 'info@ztbd.com',
  salesEmail: 'info@ztbd.com',
  address: 'Uttara Sector 4, Dhaka, Bangladesh',
  hours: 'Sat – Thu: 9:00 AM – 6:00 PM BST (Friday Closed)'
};

/**
 * 1. Full-Viewport Hero Carousel Slides (100dvh)
 * Hardware-and-installation-centric visuals highlighting flagship offerings.
 */
window.ZT_DATA.heroSlides = [
  {
    id: 'access-turnstiles',
    image: 'assets/img/hero/hero-access-turnstiles.jpg',
    fallbackImage: 'assets/images/hero-security-suite.jpg',
    alt: 'Modern corporate lobby featuring brushed stainless-steel optical flap and swing entrance barriers paired with facial recognition access control terminals',
    shortLabel: 'Access & Barriers',
    badge: 'Entrance Automation & Biometrics — Bangladesh',
    titlePrefix: 'Intelligent ',
    titleHighlight: 'Entrance Barriers & Facial',
    titleSuffix: ' Access Control.',
    caption:
      'Deploy architectural SUS304 flap gates, swing barriers, and sub-0.3s Visible-Light facial recognition terminals synchronized directly with visitor management, HR payroll, and life-safety panels.',
    primaryCtaText: 'Explore Entrance Hardware',
    primaryCtaHref: 'products.html?category=Entrance+%26+Barrier',
    secondaryCtaText: 'Request Turnstile BOQ',
    secondaryCtaTopic: 'Flap & Swing Entrance Barriers + Facial Recognition'
  },
  {
    id: 'led-conference',
    image: 'assets/img/hero/hero-led-conference.jpg',
    fallbackImage: 'assets/images/hero-security-suite.jpg',
    alt: 'Executive corporate boardroom outfitted with a seamless 4K LED video wall, interactive flat panel smart display, and 4K PTZ video conferencing system',
    shortLabel: 'LED & Conference',
    badge: 'Commercial LED Displays & Boardroom AV',
    titlePrefix: 'Fine-Pitch ',
    titleHighlight: 'LED Video Walls & Smart',
    titleSuffix: ' Conference Rooms.',
    caption:
      'Transform boardrooms, auditoriums, and public lobbies with seamless indoor/outdoor LED displays, 4K Interactive Flat Panels, K-Type kiosks, and Dante audio-video conferencing suites.',
    primaryCtaText: 'Browse LED Displays',
    primaryCtaHref: 'products.html?category=LED+Display',
    secondaryCtaText: 'Plan a Boardroom',
    secondaryCtaTopic: 'LED Video Wall, Interactive Flat Panel & Conference System'
  },
  {
    id: 'surveillance-inspection',
    image: 'assets/img/hero/hero-checkpoint-vms.jpg',
    fallbackImage: 'assets/img/hero/hero-surveillance-vms.jpg',
    alt: 'Enterprise security checkpoint with dual-energy Vita X-ray baggage scanner, walkthrough metal detector arch, and ceiling PTZ CCTV cameras',
    shortLabel: 'CCTV & Vita Screening',
    badge: 'Authorized Vita Distributor & VMS Security',
    titlePrefix: '4K AI ',
    titleHighlight: 'CCTV Surveillance & Vita',
    titleSuffix: ' Screening Checkpoints.',
    caption:
      'Protect airports, ministries, banks, and factories with NDAA-compliant 4K IP surveillance, multi-screen VMS walls, and authorized Vita X-ray baggage scanners & 33-zone walkthrough gates.',
    primaryCtaText: 'Explore Vita Inspection',
    primaryCtaHref: 'products.html?category=Inspection',
    secondaryCtaText: 'Browse CCTV Systems',
    secondaryCtaHref: 'products.html?category=CCTV+%26+Surveillance',
    secondaryIsLink: true
  },
  {
    id: 'iot-telemetry',
    image: 'assets/img/hero/hero-iot-metering.jpg',
    fallbackImage: 'assets/img/hero/hero-network-rack.jpg',
    alt: 'Industrial IoT gateways, LoRaWAN environmental probes, and smart utility metering panels deployed alongside enterprise security racks',
    shortLabel: 'AI & IoT Core',
    badge: 'Smart Sensing, Metering & Security Core',
    titlePrefix: 'Connected ',
    titleHighlight: 'IoT Telemetry & Enterprise',
    titleSuffix: ' Infrastructure.',
    caption:
      'Unify 3-phase power/water metering, cold-chain climate monitoring, PoE+ fiber backbones, and EN54 fire alarm panels into automated NOC alerts across every industrial site.',
    primaryCtaText: 'Explore IoT Platform',
    primaryCtaHref: 'iot.html',
    secondaryCtaText: 'Talk to an Engineer',
    secondaryCtaTopic: 'Industrial IoT Sensing & Enterprise Security Infrastructure'
  }
];

/**
 * 2. Company Overview Key Metrics Counter Strip
 */
window.ZT_DATA.metrics = [
  {
    value: 22,
    suffix: '+',
    label: 'Years of Engineering',
    detail: 'Delivering mission-critical security, AV & IT infrastructure since 2004'
  },
  {
    value: 42,
    suffix: '+',
    label: 'Global OEM Partners',
    detail: 'Authorized enterprise distribution including Vita, Hikvision, ZKTeco & MAXHUB'
  },
  {
    value: 120,
    suffix: '+',
    label: 'Stocked Product Models',
    detail: '7 dedicated hardware categories plus turnkey accessories ready in Dhaka'
  },
  {
    value: 650,
    suffix: '+',
    label: 'Enterprise & Govt Sites',
    detail: 'Deployed across banking, airports, RMG factories, hospitals & campuses'
  }
];

/**
 * 3. Core Security, AV & IT Services
 */
window.ZT_DATA.services = [
  {
    id: 'cctv-surveillance',
    icon: 'bi-camera-video',
    tag: 'Surveillance',
    image: 'assets/img/hero/hero-surveillance-vms.jpg',
    fallbackImage: 'assets/images/prod-dome-camera.jpg',
    title: 'CCTV Camera & AI Video Surveillance',
    href: 'products.html?category=CCTV+%26+Surveillance',
    description:
      '4K IP dome/bullet cameras, 36x laser PTZ optics, thermal cameras, body-worn gear, RAID NVRs, and multi-screen VMS command rooms.',
    highlights: ['ONVIF & NDAA Compliant', 'Thermal & AcuSense AI', 'Central VMS & RAID NVRs']
  },
  {
    id: 'access-biometrics',
    icon: 'bi-fingerprint',
    tag: 'Biometrics',
    image: 'assets/images/prod-biometric-terminal.jpg',
    fallbackImage: 'assets/images/prod-palm-terminal.jpg',
    title: 'Access Control & Time Attendance',
    href: 'products.html?category=Access+Control',
    description:
      'Fingerprint, visible-light facial recognition, NIR palm vein, USB enrollment scanners, ADMS cloud attendance, and encrypted OSDP/RFID readers.',
    highlights: ['< 0.3s Face & Palm ID', 'ADMS & HR Payroll Sync', 'DESFire EV2 / OSDP v2']
  },
  {
    id: 'entrance-inspection',
    icon: 'bi-shield-check',
    tag: 'Perimeter & Vita',
    image: 'assets/img/hero/hero-checkpoint-vms.jpg',
    fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
    title: 'Entrance Barriers & Vita Inspection',
    href: 'products.html?category=Inspection',
    description:
      'Architectural flap gates, tripod turnstiles, swing barriers, plus Vita X-ray baggage scanners, walkthrough metal detectors, UVSS & trace detectors.',
    highlights: ['Flap, Tripod & Swing Gates', 'Authorized Vita Lineup', 'X-Ray, UVSS & ETD']
  },
  {
    id: 'led-conferencing',
    icon: 'bi-display',
    tag: 'LED & ProAV',
    image: 'assets/img/hero/hero-led-conference.jpg',
    fallbackImage: 'assets/images/hero-security-suite.jpg',
    title: 'LED Displays & Conference Systems',
    href: 'products.html?category=LED+Display',
    description:
      '4K Interactive Flat Panels, fine-pitch indoor/outdoor LED walls, K-Type kiosks, LCD video walls, and Dante/PTZ boardroom conferencing.',
    highlights: ['65"–110" Smart IFPs', 'Fine-Pitch Indoor/Outdoor LED', '4K Audio & Video Rooms']
  },
  {
    id: 'fire-life-safety',
    icon: 'bi-fire',
    tag: 'Life Safety',
    image: 'https://images.unsplash.com/photo-1550496923-a0e3ef948e3a?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/images/prod-fire-panel.svg',
    title: 'Fire Safety & Clean-Agent Protection',
    href: 'products.html?category=Fire+Safety',
    description:
      'EN54 addressable fire alarm panels, conventional panels, optical smoke/heat detectors, FM-200 suppression, and emergency exit lighting.',
    highlights: ['UL / EN54 Certified Panels', 'Accord & RSC Ready', 'Turnstile Fail-Safe Sync']
  },
  {
    id: 'iot-infrastructure',
    icon: 'bi-cpu',
    tag: 'AI & IoT / Core',
    image: 'assets/img/hero/hero-iot-metering.jpg',
    fallbackImage: 'assets/img/hero/hero-network-rack.jpg',
    title: 'Smart IoT, PoE Fabrics & Accessories',
    href: 'iot.html',
    description:
      'LoRaWAN utility metering, cold-chain sensing, 10G SFP+ PoE switches, Cat6A/OS2 fiber cabling, maglocks, and SLA maintenance.',
    highlights: ['LoRaWAN & NB-IoT', '370W L2+ PoE+ Switches', 'Cat6A / Armored Fiber']
  }
];

/**
 * 4. Why Choose Us Value Propositions
 */
window.ZT_DATA.whyChooseUs = [
  {
    icon: 'bi-patch-check',
    number: '01',
    title: 'Authorized OEM & Vita Distributor',
    text: 'Direct authorized distribution for Vita Inspection, Hikvision, ZKTeco, Suprema, MAXHUB, and Absen with genuine serial warranties.'
  },
  {
    icon: 'bi-tools',
    number: '02',
    title: 'Certified Local Engineering Desk',
    text: 'Dhaka, Gazipur & Chattogram engineers handle CAD site surveys, structured Cat6A/fiber pulls, API integration, and commissioning.'
  },
  {
    icon: 'bi-lightning-charge',
    number: '03',
    title: 'Ready Dhaka Buffer Inventory',
    text: 'In-stock cameras, turnstiles, biometric terminals, switches, locks, and cables eliminate tender & project mobilization delays.'
  },
  {
    icon: 'bi-headset',
    number: '04',
    title: '24/7 NOC & Preventive SLA',
    text: 'Dedicated maintenance SLAs, quarterly preventive hardware audits, loaner spare units, and rapid on-site engineering dispatch.'
  }
];

/**
 * 5. Industries Served (Mapped directly to pre-filtered products.html?industry=<slug>)
 */
window.ZT_DATA.industries = [
  {
    slug: 'corporate',
    icon: 'bi-bank',
    tag: 'Corporate & Banking',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/img/hero/hero-access-turnstiles.jpg',
    title: 'Corporate & Offices',
    text: 'Optical lobby speed gates, touchless face/palm attendance, executive boardroom LED video walls, and 4K PTZ conferencing systems.',
    recommendedCategories: ['Access Control', 'Entrance & Barrier', 'Conference System', 'LED Display', 'CCTV & Surveillance'],
    recommendedLabels: ['Access Control', 'Conference System', 'LED Display']
  },
  {
    slug: 'airports',
    icon: 'bi-shield-lock',
    tag: 'Ports & Public Sector',
    image: 'assets/img/hero/hero-checkpoint-vms.jpg',
    fallbackImage: 'assets/images/prod-xray-scanner.svg',
    title: 'Airports & Government',
    text: 'Authorized Vita dual-energy X-ray baggage scanners, 33-zone walkthrough metal detectors, UVSS vehicle inspection, and NDAA CCTV.',
    recommendedCategories: ['Inspection', 'Entrance & Barrier', 'CCTV & Surveillance'],
    recommendedLabels: ['Vita Inspection', 'Entrance & Barrier', 'CCTV & Surveillance']
  },
  {
    slug: 'factories',
    icon: 'bi-buildings',
    tag: 'RMG & Utilities',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/images/prod-rollup-door.jpg',
    title: 'Factories & Utilities',
    text: 'Accord/RSC compliant EN54 fire alarm loops, high-throughput tripod factory gates, perimeter AI CCTV, and industrial IoT metering.',
    recommendedCategories: ['Fire Safety', 'CCTV & Surveillance', 'Access Control', 'Entrance & Barrier'],
    recommendedLabels: ['Fire Safety', 'CCTV & Surveillance', 'Access Control'],
    iotLink: 'iot.html'
  },
  {
    slug: 'retail',
    icon: 'bi-shop',
    tag: 'Commercial & Malls',
    image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/img/hero/hero-led-conference.jpg',
    title: 'Retail & Hospitality',
    text: 'Outdoor DOOH LED billboards, K-Type interactive wayfinding kiosks, people-counting AI cameras, and back-of-house access control.',
    recommendedCategories: ['LED Display', 'CCTV & Surveillance', 'Access Control'],
    recommendedLabels: ['LED Display', 'CCTV & Surveillance', 'Access Control']
  },
  {
    slug: 'healthcare',
    icon: 'bi-hospital',
    tag: 'Hospitals & Pharma',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/images/prod-palm-terminal.jpg',
    title: 'Healthcare & Pharma',
    text: 'Touchless NIR palm vein ICU/cleanroom entry, zero-contact exit sensors, addressable smoke detection, and hospital CCTV.',
    recommendedCategories: ['Access Control', 'Fire Safety', 'CCTV & Surveillance'],
    recommendedLabels: ['Access Control', 'Fire Safety', 'CCTV & Surveillance']
  },
  {
    slug: 'education',
    icon: 'bi-mortarboard',
    tag: 'Campuses & Auditoriums',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
    title: 'Education & Campuses',
    text: '86" Interactive Flat Panels for smart classrooms, auditorium audio conference arrays, library RFID turnstiles, and campus IP CCTV.',
    recommendedCategories: ['LED Display', 'Conference System', 'Entrance & Barrier', 'CCTV & Surveillance'],
    recommendedLabels: ['LED Display', 'Conference System', 'Entrance & Barrier']
  }
];

/**
 * 6. Solutions Split-Panel Mega-Menu Data (Solutions Nav Dropdown)
 */
window.ZT_DATA.solutionsMegaMenu = [
  {
    id: 'sol-surveillance',
    icon: 'bi-camera-video',
    label: 'CCTV & AI Video Surveillance',
    tagline: '4K IP Optics, Thermal & VMS Walls',
    image: 'assets/img/hero/hero-surveillance-vms.jpg',
    fallbackImage: 'assets/images/prod-dome-camera.jpg',
    overview:
      'Turnkey surveillance combining IP dome/bullet cameras, laser PTZ tracking, body-worn units, and redundant RAID NVRs for zero-blindspot operations.',
    highlights: ['AcuSense & Thermal', 'PTZ & Body-Worn', 'Central VMS Wall'],
    ctaLabel: 'Browse CCTV Catalog',
    ctaHref: 'products.html?category=CCTV+%26+Surveillance'
  },
  {
    id: 'sol-biometrics',
    icon: 'bi-fingerprint',
    label: 'Access Control & Time Attendance',
    tagline: 'Fingerprint, Face, Palm & OSDP RFID',
    image: 'assets/images/prod-biometric-terminal.jpg',
    fallbackImage: 'assets/images/prod-palm-terminal.jpg',
    overview:
      'Eliminate shift queues and credential cloning with visible-light face ID, touchless NIR palm terminals, USB scanners, and cloud ADMS attendance.',
    highlights: ['Face & Palm Vein', 'HR Payroll API Sync', 'DESFire EV2 RFID'],
    ctaLabel: 'Browse Access Control',
    ctaHref: 'products.html?category=Access+Control'
  },
  {
    id: 'sol-entrance',
    icon: 'bi-door-open',
    label: 'Entrance Turnstiles & Vita Screening',
    tagline: 'Flap/Tripod/Swing Gates & X-Ray',
    image: 'assets/img/hero/hero-checkpoint-vms.jpg',
    fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
    overview:
      'Architectural SUS304 flap, tripod, and swing barriers paired with authorized Vita X-ray scanners, walkthrough metal detectors, UVSS & ETD.',
    highlights: ['Flap, Tripod & Swing', 'Vita X-Ray & WTMD', 'UVSS & Trace Detect'],
    ctaLabel: 'View Entrance & Screening',
    ctaHref: 'products.html?category=Inspection'
  },
  {
    id: 'sol-led-conf',
    icon: 'bi-display',
    label: 'LED Displays & Conferencing',
    tagline: 'Smart IFPs, LED Walls & Dante AV',
    image: 'assets/img/hero/hero-led-conference.jpg',
    fallbackImage: 'assets/images/hero-security-suite.jpg',
    overview:
      'Ultra-narrow LCD video walls, P1.25–P10 LED displays, K-Type interactive kiosks, 4K Interactive Flat Panels, and automated AV boardrooms.',
    highlights: ['Interactive Flat Panels', 'Indoor & Outdoor LED', 'Audio & Video Conf'],
    ctaLabel: 'Browse LED & AV',
    ctaHref: 'products.html?category=LED+Display'
  },
  {
    id: 'sol-fire',
    icon: 'bi-fire',
    label: 'Fire Safety & Suppression',
    tagline: 'EN54 Addressable Panels & FM-200',
    image: 'https://images.unsplash.com/photo-1550496923-a0e3ef948e3a?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: 'assets/images/prod-fire-panel.svg',
    overview:
      'Addressable & conventional fire alarm panels, optical smoke/heat detectors, clean-agent server room suppression, and emergency exit lighting.',
    highlights: ['EN54 / UL Certified', 'FM-200 Clean Agent', 'Accord/RSC Compliant'],
    ctaLabel: 'View Fire Safety',
    ctaHref: 'products.html?category=Fire+Safety'
  },
  {
    id: 'sol-iot',
    icon: 'bi-cpu',
    label: 'AI & IoT Telemetry Platform',
    tagline: 'LoRaWAN, Smart Metering & Cold Chain',
    image: 'assets/img/hero/hero-iot-metering.jpg',
    fallbackImage: 'assets/img/hero/hero-network-rack.jpg',
    overview:
      'Connect utility meters, chiller probes, electrical risers, and LoRaWAN field gateways into live dashboards with automated SMS/ERP alerting.',
    highlights: ['Smart Power/Water', 'LoRaWAN & NB-IoT', 'On-Prem & Cloud'],
    ctaLabel: 'Explore IoT Solutions',
    ctaHref: 'iot.html'
  }
];

/**
 * 7. Dedicated IoT Solutions Page Data
 */
window.ZT_DATA.iot = {
  painPoints: [
    'Manual utility meter readings cause billing delays, human transcription errors, and blind consumption peaks.',
    'Undetected water pipe leaks, cold-chain temperature drift, or power phase faults lead to costly inventory loss.',
    'Siloed facility equipment lacks real-time visibility across multi-branch factories, warehouses, and offices.',
    'Reactive maintenance schedules trigger unplanned machine downtime instead of condition-based alerts.'
  ],
  capabilities: [
    {
      icon: 'bi-speedometer2',
      tag: 'Metering',
      image: 'assets/img/hero/hero-iot-metering.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Smart Metering (Water / Power / Gas)',
      text: 'Automated ultrasonic water meters, 3-phase smart energy analyzers, and pulse gas telemetry with automated tenant billing exports.'
    },
    {
      icon: 'bi-thermometer-half',
      tag: 'Environment',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Environmental & Facility Monitoring',
      text: 'Continuous monitoring of temperature, humidity, CO2/PM2.5 indoor air quality, differential cleanroom pressure, and water leaks.'
    },
    {
      icon: 'bi-broadcast-pin',
      tag: 'Connectivity',
      image: 'assets/img/hero/hero-network-rack.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Multi-Mode IoT Connectivity',
      text: 'Flexible field transport over LoRaWAN long-range sub-GHz gateways, NB-IoT, LTE-M cellular, RS485 Modbus, and encrypted MQTT.'
    },
    {
      icon: 'bi-cpu',
      tag: 'Fleet OTA',
      image: 'https://images.unsplash.com/photo-1564457461758-8ff96e439e83?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Device Management & OTA Updates',
      text: 'Zero-touch device provisioning, remote diagnostics, battery telemetry alerts, and cryptographically signed Over-The-Air firmware updates.'
    },
    {
      icon: 'bi-graph-up-arrow',
      tag: 'Analytics',
      image: 'assets/img/hero/hero-led-conference.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Analytics Dashboards & Rule Alerts',
      text: 'Customizable live NOC widgets, historical trend heatmaps, and instant SMS, email, WhatsApp, or ERP webhook escalations.'
    }
  ],
  howItWorks: [
    {
      step: '01',
      title: 'Select Sensors & Connectivity',
      text: 'Match industrial meters, probes, and wireless protocols (LoRaWAN, NB-IoT, Modbus) to site distance and power limits.'
    },
    {
      step: '02',
      title: 'Deploy Gateways & Register Devices',
      text: 'Install IP67 field gateways and onboard endpoints with unique mTLS keys and zero-touch provisioning.'
    },
    {
      step: '03',
      title: 'Ingest, Store & Normalize Telemetry',
      text: 'Stream encrypted MQTT/CoAP payloads into time-series databases with standardized JSON schemas.'
    },
    {
      step: '04',
      title: 'Analyze, Alert & Integrate',
      text: 'Visualize live KPIs, trigger automated threshold actions, and sync telemetry into ERP, SCADA, or BMS suites.'
    }
  ],
  useCases: [
    {
      icon: 'bi-droplet-half',
      title: 'Smart Utility & Sub-Metering',
      text: 'Real-time kWh, kVA power factor, and chilled-water metering across commercial towers and factory floors.'
    },
    {
      icon: 'bi-exclamation-diamond',
      title: 'Water Leak & Flood Detection',
      text: 'Under-floor sensing ropes in data centers, electrical risers, and basements trigger instant valve shutoff alerts.'
    },
    {
      icon: 'bi-snow2',
      title: 'Cold Chain & Pharma Storage',
      text: 'WHO-compliant continuous temperature/humidity logging for vaccine depots, food processing, and reagent vaults.'
    },
    {
      icon: 'bi-lightning',
      title: 'Building Energy Optimization',
      text: 'Occupancy-driven HVAC and lighting automation reducing commercial electricity waste by up to 24%.'
    }
  ],
  deploymentModels: [
    {
      badge: 'Maximum Control',
      title: 'On-Premises Enterprise Server',
      text: 'Full data residency inside your Dhaka data center or factory server room—ideal for banking, defense, and air-gapped networks.'
    },
    {
      badge: 'Fastest Rollout',
      title: 'Managed Cloud-Hosted SaaS',
      text: 'High-availability cloud telemetry dashboards with zero server maintenance, automatic backups, and mobile access.'
    },
    {
      badge: 'Low-Latency Resilience',
      title: 'Hybrid Edge + Cloud',
      text: 'Local edge gateways run critical automation rules offline during ISP outages while syncing analytics to the central cloud.'
    }
  ],
  partners: [
    { name: 'Milesight IoT', role: 'LoRaWAN Gateways & Sensors' },
    { name: 'ThingsBoard', role: 'Telemetry & Rule Engine' },
    { name: 'Teltonika Networks', role: 'Industrial Cellular Routers' },
    { name: 'Advantech', role: 'Edge Gateways & Modbus I/O' },
    { name: 'DeepX AI', role: 'Edge Neural Vision' },
    { name: 'Gopher Security', role: 'Zero-Trust IoT Security' }
  ],
  relevantIndustries: [
    {
      icon: 'bi-lightning-charge',
      tag: 'Utilities',
      slug: 'factories',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/img/hero/hero-iot-metering.jpg',
      title: 'Utilities & Energy',
      text: 'Grid substation monitoring, smart water/gas metering, and transformer thermal alerts.'
    },
    {
      icon: 'bi-gear-wide-connected',
      tag: 'Industry 4.0',
      slug: 'factories',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Manufacturing & RMG',
      text: 'Compressed air leak tracking, boiler steam telemetry, and OEE machine uptime.'
    },
    {
      icon: 'bi-heart-pulse',
      tag: 'Healthcare',
      slug: 'healthcare',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-palm-terminal.jpg',
      title: 'Healthcare & Labs',
      text: 'Cold-storage vaccine logs, medical gas pressure, and sterile room differential telemetry.'
    },
    {
      icon: 'bi-bank2',
      tag: 'Smart Cities',
      slug: 'airports',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/img/hero/hero-checkpoint-vms.jpg',
      title: 'Government & Smart Cities',
      text: 'Flood-level river sensors, smart street lighting, and municipal building energy audits.'
    },
    {
      icon: 'bi-truck',
      tag: 'Logistics',
      slug: 'retail',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-rollup-door.jpg',
      title: 'Logistics & Cold Storage',
      text: 'GPS/BLE cargo temperature tracking and automated warehouse dock monitoring.'
    }
  ],
  faqs: [
    {
      q: 'Which wireless and industrial protocols does Zarif Technology IoT support?',
      a: 'Our platform natively supports LoRaWAN (AS923/IN865/EU868 bands), NB-IoT, 4G LTE-M, Wi-Fi, BLE, RS485 Modbus RTU/TCP, BACnet, and encrypted MQTT/CoAP payloads—allowing seamless onboarding of both new wireless probes and legacy factory PLCs.'
    },
    {
      q: 'How is data security and device authentication enforced?',
      a: 'Every sensor gateway authenticates via X.509 mTLS certificates or hardware root-of-trust tokens. All telemetry is encrypted end-to-end (TLS 1.3), segmented into dedicated IoT VLANs, and protected against unauthorized firmware tampering.'
    },
    {
      q: 'Can IoT telemetry integrate with our existing ERP, SCADA, or BMS software?',
      a: 'Yes. The telemetry engine exposes RESTful APIs, outbound webhooks, MQTT brokers, and OPC-UA/BACnet connectors so consumption metrics and fault alerts flow directly into SAP, Odoo, custom HR/BMS portals, or NOC ticketing systems.'
    },
    {
      q: 'What happens if internet connectivity drops at a remote factory or warehouse?',
      a: 'Edge gateways buffer time-series readings locally on industrial flash storage and execute local safety rules (such as local siren triggers or valve shutoffs) autonomously. Once connectivity returns, buffered telemetry backfills automatically in chronological order.'
    },
    {
      q: 'How quickly can an enterprise pilot deployment go live in Bangladesh?',
      a: 'A standard pilot covering 10–30 metering or environmental sensing points can be surveyed, installed, and live on dashboards within 7 to 14 business days from Dhaka inventory.'
    }
  ]
};
