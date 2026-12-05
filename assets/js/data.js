/**
 * ============================================================================
 * Zarif Technology — Centralized Structured Data Store (assets/js/data.js)
 * Modular ES6 JSON-like data arrays for easy Django template / API swapping.
 * ============================================================================
 */

window.ZT_DATA = {
  brand: {
    name: 'Zarif Technology',
    tagline: 'Security • Solution • AI & IoT',
    phone: '+880 1515-261010',
    landline: '+880 0-00000000',
    email: 'info@ztbd.com',
    address: 'Uttara Sector 4, Dhaka, Bangladesh',
    hours: 'Sat – Thu: 9:00 AM – 6:00 PM BST'
  },

  /**
   * 1. Full-Viewport Hero Carousel Slides (100dvh)
   * Swap `image`, `titleHighlight`, `caption`, and CTA targets as needed.
   */
  heroSlides: [
    {
      id: 'surveillance-vms',
      image: 'assets/img/hero/hero-surveillance-vms.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      alt: 'Enterprise PTZ and IP dome security camera mounted in a modern facility with a multi-screen VMS monitoring wall in the background',
      shortLabel: 'Surveillance & VMS',
      badge: 'Surveillance & Command Deployment — Bangladesh',
      titlePrefix: '4K IP ',
      titleHighlight: 'Surveillance & VMS',
      titleSuffix: ' Command Systems.',
      caption:
        'Enterprise PTZ and vandal-proof IP dome cameras integrated with multi-screen Video Management System (VMS) command walls and redundant RAID NVRs for zero-blindspot facility visibility.',
      primaryCtaText: 'Request Security BOQ',
      primaryCtaTopic: 'CCTV Surveillance & VMS Command Center',
      secondaryCtaText: 'Browse Surveillance',
      secondaryCtaHref: 'products.html?category=CCTV+%26+Surveillance'
    },
    {
      id: 'access-turnstiles',
      image: 'assets/img/hero/hero-access-turnstiles.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      alt: 'Brushed stainless-steel optical flap barrier turnstiles paired with a biometric facial-recognition and RFID terminal in a modern corporate lobby',
      shortLabel: 'Access & Turnstiles',
      badge: 'Access Control & Entrance Automation',
      titlePrefix: 'Intelligent ',
      titleHighlight: 'Turnstiles & Biometric',
      titleSuffix: ' Lobby Control.',
      caption:
        'Deploy stainless-steel optical speed gates, touchless Visible-Light facial terminals, and automated sliding glass doors synced directly with corporate HR, visitor badges, and fire-alarm panels.',
      primaryCtaText: 'Get Access Quote',
      primaryCtaTopic: 'Optical Turnstiles & Biometric Access Control',
      secondaryCtaText: 'Explore Access Hardware',
      secondaryCtaHref: 'products.html?category=Entrance+%26+Barrier+Control'
    },
    {
      id: 'iot-telemetry',
      image: 'assets/img/hero/hero-iot-metering.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      alt: 'Industrial IoT gateway hardware, LoRaWAN environmental sensors, and digital smart utility metering panels mounted in a clean facility',
      shortLabel: 'IoT & Metering',
      badge: 'Connected Industrial IoT & Smart Metering',
      titlePrefix: 'Industrial ',
      titleHighlight: 'IoT Gateways & Smart',
      titleSuffix: ' Utility Metering.',
      caption:
        'Monitor 3-phase power, water flow, cold-chain temperature, and cleanroom air quality via rugged LoRaWAN gateways and digital metering panels with live ERP & SCADA alerts.',
      primaryCtaText: 'Talk to an IoT Engineer',
      primaryCtaTopic: 'Industrial IoT & Smart Metering Platform',
      secondaryCtaText: 'Explore IoT Solutions',
      secondaryCtaHref: 'iot.html'
    },
    {
      id: 'network-rack',
      image: 'assets/img/hero/hero-network-rack.jpg',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      alt: 'Enterprise 19-inch rack-mounted firewalls, managed core network switches, and structured fiber-optic patch panels in a data center',
      shortLabel: 'Network & Cyber',
      badge: 'Enterprise Network & Security Rack Core',
      titlePrefix: 'Resilient ',
      titleHighlight: 'Firewalls, Core Switches',
      titleSuffix: ' & Fiber Backbones.',
      caption:
        'High-availability rack-mounted next-gen firewalls, PoE+ campus core switches, immutable backup appliances, and structured fiber-optic cabling engineered for 99.99% enterprise uptime.',
      primaryCtaText: 'Request Infrastructure BOQ',
      primaryCtaTopic: 'Enterprise Firewall & Core Network Deployment',
      secondaryCtaText: 'View OEM Partners',
      secondaryCtaHref: 'vendors.html'
    }
  ],

  /**
   * 2. Company Overview Key Metrics Counter Strip
   */
  metrics: [
    {
      value: 22,
      suffix: '+',
      label: 'Years of Experience',
      detail: 'Delivering mission-critical IT & physical security since 2004'
    },
    {
      value: 38,
      suffix: '+',
      label: 'Global OEM Partners',
      detail: 'Authorized enterprise distribution across 9 technology domains'
    },
    {
      value: 140,
      suffix: '+',
      label: 'Enterprise Solutions',
      detail: 'Turnkey surveillance, access, IoT, and cyber defense blueprints'
    },
    {
      value: 650,
      suffix: '+',
      label: 'Corporate & Govt Clients',
      detail: 'Trusted across banking, RMG, healthcare, and public infrastructure'
    }
  ],

  /**
   * 3. Core Security & IT Services (Modeled on gtclsecurity.com)
   */
  services: [
    {
      id: 'cctv-surveillance',
      icon: 'bi-camera-video',
      tag: 'Surveillance',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-dome-camera.jpg',
      title: 'CCTV Camera & AI Video Surveillance',
      description:
        '4K IP dome/bullet cameras, PTZ thermal optics, RAID NVR storage, and intelligent perimeter video analytics for 24/7 facility visibility.',
      highlights: ['ONVIF & NDAA Compliant', '120dB True WDR Night Vision', 'Central VMS Control Room']
    },
    {
      id: 'access-biometrics',
      icon: 'bi-person-bounding-box',
      tag: 'Biometrics',
      image: 'https://images.unsplash.com/photo-1614064548237-096f735f344f?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-biometric-terminal.jpg',
      title: 'Access Control & Time Attendance',
      description:
        'Visible-light facial recognition, palm vein, SilkID fingerprint, and smart RFID door controllers integrated seamlessly with HR & ERP payroll.',
      highlights: ['< 0.3s Anti-Spoof Face ID', 'Multi-Branch Cloud Push', 'Magnetic & Strike Locks']
    },
    {
      id: 'entrance-vehicle',
      icon: 'bi-shield-check',
      tag: 'Perimeter',
      image: 'assets/images/hero-security-suite.jpg',
      fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
      title: 'Entrance, Turnstiles & Vehicle Security',
      description:
        'Optical flap barriers, tripod turnstiles, 1.5s UHF RFID boom barriers, under-vehicle inspection systems (UVSS), and X-ray baggage scanners.',
      highlights: ['Anti-Tailgating IR Array', 'ANPR Plate Recognition', 'Fire-Alarm Fail-Safe']
    },
    {
      id: 'fire-life-safety',
      icon: 'bi-fire',
      tag: 'Life Safety',
      image: 'https://images.unsplash.com/photo-1550496923-a0e3ef948e3a?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-fire-panel.svg',
      title: 'Fire Safety & Environmental Protection',
      description:
        'Addressable fire alarm panels, clean-agent suppression, hypoxic fire prevention, and automated emergency door release for Accord/RSC compliance.',
      highlights: ['UL / EN54 Certified Panels', 'Gas & Smoke Early Warning', 'Automated Evacuation Sync']
    },
    {
      id: 'network-cyber',
      icon: 'bi-hdd-network',
      tag: 'Cyber & Core IT',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-nvr.jpg',
      title: 'Enterprise Networking & Cybersecurity',
      description:
        'Core switching, SASE next-gen firewalls, XDR endpoint protection, immutable backup appliances, and structured Cat6A/fiber cabling.',
      highlights: ['Zero-Trust Segmentation', '24/7 Threat Telemetry', 'HCI & Server Virtualization']
    },
    {
      id: 'av-automation',
      icon: 'bi-building-gear',
      tag: 'Smart Buildings',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-sliding-door.jpg',
      title: 'Audio-Visual, Digital Signage & Automation',
      description:
        'Commercial LED video walls, boardroom conferencing, PA evacuation audio, queue management kiosks, and automated glass entrance doors.',
      highlights: ['Brushless Sliding Doors', '4K Commercial Signage', 'Integrated BMS Control']
    }
  ],

  /**
   * 4. Why Choose Us Value Propositions
   */
  whyChooseUs: [
    {
      icon: 'bi-patch-check',
      number: '01',
      title: 'Authorized Global OEM Sourcing',
      text: '100% genuine hardware procured directly from Tier-1 global technology vendors with full factory warranty and compliance certificates.'
    },
    {
      icon: 'bi-tools',
      number: '02',
      title: 'Certified Local Engineering Team',
      text: 'Dedicated Dhaka & Chattogram engineers handle CAD site surveys, structured fiber/Cat6 cabling, API integration, and commissioning.'
    },
    {
      icon: 'bi-lightning-charge',
      number: '03',
      title: 'Rapid Turnkey Deployment',
      text: 'Local warehouse buffer stock for critical cameras, biometric terminals, and IoT gateways ensures zero procurement delays.'
    },
    {
      icon: 'bi-headset',
      number: '04',
      title: '24/7 SLA & Preventive Care',
      text: 'Around-the-clock NOC diagnostics, quarterly preventive health audits, and rapid hardware replacement guarantees.'
    }
  ],

  /**
   * 5. Industries Served (Modeled on gtclsecurity.com)
   */
  industries: [
    {
      icon: 'bi-bank',
      tag: 'Finance',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/hero-security-suite.jpg',
      title: 'Corporate & Banking',
      text: 'Vault surveillance, multi-floor RFID turnstiles, SASE branch connectivity, and boardroom AV systems.'
    },
    {
      icon: 'bi-buildings',
      tag: 'Industrial',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-rollup-door.jpg',
      title: 'Manufacturing & RMG',
      text: 'High-throughput factory attendance gates, Accord/RSC fire safety integration, and industrial IoT energy metering.'
    },
    {
      icon: 'bi-hospital',
      tag: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-swing-door.jpg',
      title: 'Healthcare & Pharma',
      text: 'Touchless palm biometrics, cleanroom automatic doors, and cold-chain vaccine/lab temperature monitoring.'
    },
    {
      icon: 'bi-shield-lock',
      tag: 'Public Sector',
      image: 'https://images.unsplash.com/photo-1564457461758-8ff96e439e83?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-xray-scanner.svg',
      title: 'Government & Defense',
      text: 'X-ray baggage screening, UVSS vehicle inspection, perimeter radar cameras, and air-gapped on-prem security.'
    },
    {
      icon: 'bi-mortarboard',
      tag: 'Education',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
      title: 'Education & Smart Campuses',
      text: 'Campus-wide IP CCTV networks, library RFID gates, smart classroom AV, and automated hostel access.'
    },
    {
      icon: 'bi-shop',
      tag: 'Commercial',
      image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=1200&q=80',
      fallbackImage: 'assets/images/prod-sliding-door.jpg',
      title: 'Retail, Malls & Logistics',
      text: 'Loss-prevention AI analytics, digital signage walls, automated sliding entrances, and fleet bay barriers.'
    }
  ],

  /**
   * 6. Vendors / OEM Directory Categories & Entries (Modeled on smartdataltd.com/vendors)
   * Swap `logoText` / `logoUrl` / `name` / `summary` to update partners effortlessly.
   */
  vendorCategories: [
    { id: 'all', label: 'All' },
    { id: 'Detection & Response', label: 'Detection & Response' },
    { id: 'Network Security & SASE', label: 'Network Security & SASE' },
    { id: 'Application & Data Security', label: 'Application & Data Security' },
    { id: 'Vulnerability & Threat Intelligence', label: 'Vulnerability & Threat Intelligence' },
    { id: 'Networking & Infrastructure', label: 'Networking & Infrastructure' },
    { id: 'Cloud, Data & DevSecOps', label: 'Cloud, Data & DevSecOps' },
    { id: 'AV, Surveillance & IoT Security', label: 'AV, Surveillance & IoT Security' },
    { id: 'AI & IoT', label: 'AI & IoT' },
    { id: 'Fire Safety & Environment', label: 'Fire Safety & Environment' }
  ],

  vendors: [
    // Detection & Response (4)
    {
      id: 'palo-alto-networks',
      name: 'Palo Alto Networks',
      category: 'Detection & Response',
      domain: 'paloaltonetworks.com',
      url: 'https://www.paloaltonetworks.com/',
      logo: 'https://logo.clearbit.com/paloaltonetworks.com',
      summary: 'AI-driven Cortex XDR, automated SOC incident response, and precision enterprise threat prevention.',
      featured: true
    },
    {
      id: 'crowdstrike',
      name: 'CrowdStrike',
      category: 'Detection & Response',
      domain: 'crowdstrike.com',
      url: 'https://www.crowdstrike.com/',
      logo: 'https://logo.clearbit.com/crowdstrike.com',
      summary: 'Cloud-native Falcon XDR endpoint security, managed threat hunting, and identity threat protection.',
      featured: true
    },
    {
      id: 'sentinelone',
      name: 'SentinelOne',
      category: 'Detection & Response',
      domain: 'sentinelone.com',
      url: 'https://www.sentinelone.com/',
      logo: 'https://logo.clearbit.com/sentinelone.com',
      summary: 'Autonomous Singularity XDR platform protecting endpoints, cloud workloads, and identity surfaces.',
      featured: false
    },
    {
      id: 'splunk',
      name: 'Splunk',
      category: 'Detection & Response',
      domain: 'splunk.com',
      url: 'https://www.splunk.com/',
      logo: 'https://logo.clearbit.com/splunk.com',
      summary: 'Enterprise SIEM, SOAR security automation, and unified observability across hybrid IT operations.',
      featured: false
    },

    // Network Security & SASE (4)
    {
      id: 'fortinet',
      name: 'Fortinet',
      category: 'Network Security & SASE',
      domain: 'fortinet.com',
      url: 'https://www.fortinet.com/',
      logo: 'https://logo.clearbit.com/fortinet.com',
      summary: 'FortiGate next-generation firewalls, secure SD-WAN, and unified SASE branch security fabric.',
      featured: true
    },
    {
      id: 'checkpoint',
      name: 'Check Point',
      category: 'Network Security & SASE',
      domain: 'checkpoint.com',
      url: 'https://www.checkpoint.com/',
      logo: 'https://logo.clearbit.com/checkpoint.com',
      summary: 'Quantum next-gen firewalls, Harmony SASE zero-trust access, and unified Infinity threat defense.',
      featured: false
    },
    {
      id: 'zscaler',
      name: 'Zscaler',
      category: 'Network Security & SASE',
      domain: 'zscaler.com',
      url: 'https://www.zscaler.com/',
      logo: 'https://logo.clearbit.com/zscaler.com',
      summary: 'Cloud-native Zero Trust Exchange securing hybrid workforces and multi-branch SaaS traffic.',
      featured: false
    },
    {
      id: 'sophos',
      name: 'Sophos',
      category: 'Network Security & SASE',
      domain: 'sophos.com',
      url: 'https://www.sophos.com/',
      logo: 'https://logo.clearbit.com/sophos.com',
      summary: 'Synchronized XGS firewalls, MDR managed threat response, and unified branch & endpoint defense.',
      featured: false
    },

    // Application & Data Security (4)
    {
      id: 'cloudflare',
      name: 'Cloudflare',
      category: 'Application & Data Security',
      domain: 'cloudflare.com',
      url: 'https://www.cloudflare.com/',
      logo: 'https://logo.clearbit.com/cloudflare.com',
      summary: 'Global WAAP application protection, L3–L7 DDoS mitigation, API shield, and Zero Trust tunnels.',
      featured: true
    },
    {
      id: 'f5',
      name: 'F5',
      category: 'Application & Data Security',
      domain: 'f5.com',
      url: 'https://www.f5.com/',
      logo: 'https://logo.clearbit.com/f5.com',
      summary: 'Enterprise BIG-IP application delivery controllers, advanced WAF, and multi-cloud API security.',
      featured: false
    },
    {
      id: 'imperva',
      name: 'Imperva',
      category: 'Application & Data Security',
      domain: 'imperva.com',
      url: 'https://www.imperva.com/',
      logo: 'https://logo.clearbit.com/imperva.com',
      summary: 'Enterprise Web Application Firewall (WAF), DDoS protection, API discovery, and database auditing.',
      featured: false
    },
    {
      id: 'cyberark',
      name: 'CyberArk',
      category: 'Application & Data Security',
      domain: 'cyberark.com',
      url: 'https://www.cyberark.com/',
      logo: 'https://logo.clearbit.com/cyberark.com',
      summary: 'Privileged Access Management (PAM) vaulting credentials across core servers, cloud, and DevOps.',
      featured: false
    },

    // Vulnerability & Threat Intelligence (4)
    {
      id: 'tenable',
      name: 'Tenable',
      category: 'Vulnerability & Threat Intelligence',
      domain: 'tenable.com',
      url: 'https://www.tenable.com/',
      logo: 'https://logo.clearbit.com/tenable.com',
      summary: 'Continuous exposure management, Nessus vulnerability scanning, and OT/IoT asset risk scoring.',
      featured: false
    },
    {
      id: 'rapid7',
      name: 'Rapid7',
      category: 'Vulnerability & Threat Intelligence',
      domain: 'rapid7.com',
      url: 'https://www.rapid7.com/',
      logo: 'https://logo.clearbit.com/rapid7.com',
      summary: 'InsightVM vulnerability analytics, application DAST testing, and managed detection workflows.',
      featured: false
    },
    {
      id: 'qualys',
      name: 'Qualys',
      category: 'Vulnerability & Threat Intelligence',
      domain: 'qualys.com',
      url: 'https://www.qualys.com/',
      logo: 'https://logo.clearbit.com/qualys.com',
      summary: 'Cloud-based VMDR vulnerability scanning, policy compliance auditing, and automated patching.',
      featured: false
    },
    {
      id: 'recorded-future',
      name: 'Recorded Future',
      category: 'Vulnerability & Threat Intelligence',
      domain: 'recordedfuture.com',
      url: 'https://www.recordedfuture.com/',
      logo: 'https://logo.clearbit.com/recordedfuture.com',
      summary: 'Real-time threat intelligence platform tracking dark-web credential leaks and active threat actors.',
      featured: false
    },

    // Networking & Infrastructure (4)
    {
      id: 'cisco',
      name: 'Cisco',
      category: 'Networking & Infrastructure',
      domain: 'cisco.com',
      url: 'https://www.cisco.com/',
      logo: 'https://logo.clearbit.com/cisco.com',
      summary: 'Catalyst campus switching, Meraki cloud networking, data center Nexus fabrics, and Secure Firewall.',
      featured: true
    },
    {
      id: 'juniper-networks',
      name: 'Juniper Networks',
      category: 'Networking & Infrastructure',
      domain: 'juniper.net',
      url: 'https://www.juniper.net/',
      logo: 'https://logo.clearbit.com/juniper.net',
      summary: 'AI-native Mist enterprise Wi-Fi, high-capacity core routing, and automated data center switching.',
      featured: false
    },
    {
      id: 'hpe-aruba',
      name: 'HPE Aruba',
      category: 'Networking & Infrastructure',
      domain: 'arubanetworks.com',
      url: 'https://www.arubanetworks.com/',
      logo: 'https://logo.clearbit.com/arubanetworks.com',
      summary: 'Enterprise Wi-Fi 6E/7 wireless access, ClearPass NAC, and edge-to-cloud campus switching.',
      featured: false
    },
    {
      id: 'arista-networks',
      name: 'Arista Networks',
      category: 'Networking & Infrastructure',
      domain: 'arista.com',
      url: 'https://www.arista.com/',
      logo: 'https://logo.clearbit.com/arista.com',
      summary: 'Cognitive campus switches, ultra-low-latency data center fabrics, and zero-touch telemetry.',
      featured: false
    },

    // Cloud, Data & DevSecOps (4)
    {
      id: 'rubrik',
      name: 'Rubrik',
      category: 'Cloud, Data & DevSecOps',
      domain: 'rubrik.com',
      url: 'https://www.rubrik.com/',
      logo: 'https://logo.clearbit.com/rubrik.com',
      summary: 'Zero-trust immutable backup appliances and rapid ransomware recovery across hybrid environments.',
      featured: false
    },
    {
      id: 'wiz',
      name: 'Wiz',
      category: 'Cloud, Data & DevSecOps',
      domain: 'wiz.io',
      url: 'https://www.wiz.io/',
      logo: 'https://logo.clearbit.com/wiz.io',
      summary: 'Agentless CNAPP cloud security scanning Kubernetes, containers, and multi-cloud misconfigurations.',
      featured: false
    },
    {
      id: 'hashicorp',
      name: 'HashiCorp',
      category: 'Cloud, Data & DevSecOps',
      domain: 'hashicorp.com',
      url: 'https://www.hashicorp.com/',
      logo: 'https://logo.clearbit.com/hashicorp.com',
      summary: 'Secrets management with Vault and automated multi-cloud infrastructure provisioning via Terraform.',
      featured: false
    },
    {
      id: 'datadog',
      name: 'Datadog',
      category: 'Cloud, Data & DevSecOps',
      domain: 'datadoghq.com',
      url: 'https://www.datadoghq.com/',
      logo: 'https://logo.clearbit.com/datadoghq.com',
      summary: 'Full-stack infrastructure observability, APM tracing, log management, and real-time SLA alerting.',
      featured: false
    },

    // AV, Surveillance & IoT Security (6)
    {
      id: 'hikvision',
      name: 'Hikvision',
      category: 'AV, Surveillance & IoT Security',
      domain: 'hikvision.com',
      url: 'https://www.hikvision.com/',
      logo: 'https://logo.clearbit.com/hikvision.com',
      summary: 'AcuSense 4K IP surveillance cameras, deep-learning NVRs, LED video walls, and perimeter radar.',
      featured: true
    },
    {
      id: 'dahua-technology',
      name: 'Dahua Technology',
      category: 'AV, Surveillance & IoT Security',
      domain: 'dahuasecurity.com',
      url: 'https://www.dahuasecurity.com/',
      logo: 'https://logo.clearbit.com/dahuasecurity.com',
      summary: 'WizSense AI IP video surveillance, thermal perimeter cameras, ANPR gates, and smart VMS platforms.',
      featured: false
    },
    {
      id: 'axis-communications',
      name: 'Axis Communications',
      category: 'AV, Surveillance & IoT Security',
      domain: 'axis.com',
      url: 'https://www.axis.com/',
      logo: 'https://logo.clearbit.com/axis.com',
      summary: 'NDAA-compliant network cameras, IP horn speakers, intercoms, and hardened video management.',
      featured: false
    },
    {
      id: 'zkteco',
      name: 'ZKTeco',
      category: 'AV, Surveillance & IoT Security',
      domain: 'zkteco.com',
      url: 'https://www.zkteco.com/',
      logo: 'https://logo.clearbit.com/zkteco.com',
      summary: 'Visible-light facial attendance terminals, optical flap turnstiles, boom gates, and X-ray scanners.',
      featured: true
    },
    {
      id: 'milestone-systems',
      name: 'Milestone Systems',
      category: 'AV, Surveillance & IoT Security',
      domain: 'milestonesys.com',
      url: 'https://www.milestonesys.com/',
      logo: 'https://logo.clearbit.com/milestonesys.com',
      summary: 'Open-platform XProtect VMS orchestrating multi-vendor IP cameras, AI analytics, and access control.',
      featured: false
    },
    {
      id: 'genetec',
      name: 'Genetec',
      category: 'AV, Surveillance & IoT Security',
      domain: 'genetec.com',
      url: 'https://www.genetec.com/',
      logo: 'https://logo.clearbit.com/genetec.com',
      summary: 'Unified Security Center platform combining enterprise video management, ALPR, and access control.',
      featured: false
    },

    // AI & IoT (4)
    {
      id: 'milesight',
      name: 'Milesight',
      category: 'AI & IoT',
      domain: 'milesight.com',
      url: 'https://www.milesight.com/',
      logo: 'https://logo.clearbit.com/milesight.com',
      summary: 'Industrial LoRaWAN gateways, smart metering nodes, IAQ environmental sensors, and AIoT cameras.',
      featured: true
    },
    {
      id: 'kerlink',
      name: 'Kerlink',
      category: 'AI & IoT',
      domain: 'kerlink.com',
      url: 'https://www.kerlink.com/',
      logo: 'https://logo.clearbit.com/kerlink.com',
      summary: 'Carrier-grade Wirnet LoRaWAN outdoor/indoor IoT gateways for smart cities and industrial utilities.',
      featured: false
    },
    {
      id: 'thingsboard',
      name: 'ThingsBoard',
      category: 'AI & IoT',
      domain: 'thingsboard.io',
      url: 'https://thingsboard.io/',
      logo: 'https://logo.clearbit.com/thingsboard.io',
      summary: 'Scalable IoT telemetry ingestion, rule-engine automation, multi-tenant dashboards, and OTA updates.',
      featured: false
    },
    {
      id: 'teltonika-networks',
      name: 'Teltonika Networks',
      category: 'AI & IoT',
      domain: 'teltonika-networks.com',
      url: 'https://www.teltonika-networks.com/',
      logo: 'https://logo.clearbit.com/teltonika-networks.com',
      summary: 'Rugged industrial 4G/5G cellular routers, Modbus gateways, and remote RMS fleet management.',
      featured: false
    },

    // Fire Safety & Environment (4)
    {
      id: 'bosch-security',
      name: 'Bosch Security',
      category: 'Fire Safety & Environment',
      domain: 'boschsecurity.com',
      url: 'https://www.boschsecurity.com/',
      logo: 'https://logo.clearbit.com/boschsecurity.com',
      summary: 'EN54 addressable fire alarm panels, PRAESENSA public address, and industrial life-safety systems.',
      featured: false
    },
    {
      id: 'honeywell',
      name: 'Honeywell',
      category: 'Fire Safety & Environment',
      domain: 'honeywell.com',
      url: 'https://www.honeywell.com/',
      logo: 'https://logo.clearbit.com/honeywell.com',
      summary: 'Enterprise fire detection panels, aspiration smoke detectors, gas monitoring, and building BMS.',
      featured: false
    },
    {
      id: 'firepass',
      name: 'FirePASS',
      category: 'Fire Safety & Environment',
      domain: 'firepass.com',
      url: 'https://www.firepass.com/',
      logo: 'https://logo.clearbit.com/firepass.com',
      summary: 'Oxygen-reduction hypoxic fire prevention systems safeguarding mission-critical server rooms & vaults.',
      featured: false
    },
    {
      id: 'purafil',
      name: 'Purafil',
      category: 'Fire Safety & Environment',
      domain: 'purafil.com',
      url: 'https://www.purafil.com/',
      logo: 'https://logo.clearbit.com/purafil.com',
      summary: 'Gas-phase air filtration and real-time corrosive gas monitoring for data centers and cleanrooms.',
      featured: false
    }
  ],

  /**
   * 7. Dedicated IoT Solutions Page Data (Modeled on smartdataltd.com/solutions/iot)
   */
  iot: {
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
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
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
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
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
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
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
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        title: 'Utilities & Energy',
        text: 'Grid substation monitoring, smart water/gas metering, and transformer thermal alerts.'
      },
      {
        icon: 'bi-gear-wide-connected',
        tag: 'Industry 4.0',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        title: 'Manufacturing & RMG',
        text: 'Compressed air leak tracking, boiler steam telemetry, and OEE machine uptime.'
      },
      {
        icon: 'bi-heart-pulse',
        tag: 'Healthcare',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        title: 'Healthcare & Labs',
        text: 'Cold-storage vaccine logs, medical gas pressure, and sterile room differential telemetry.'
      },
      {
        icon: 'bi-bank2',
        tag: 'Smart Cities',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        title: 'Government & Smart Cities',
        text: 'Flood-level river sensors, smart street lighting, and municipal building energy audits.'
      },
      {
        icon: 'bi-truck',
        tag: 'Logistics',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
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
  },

  /**
   * 8. Enterprise Hardware Product Catalog (Modeled on gtclsecurity.com)
   * Map directly to Django Product models later with zero HTML duplication.
   */
  productCategories: [
    { id: 'all', label: 'All' },
    { id: 'CCTV & Surveillance', label: 'CCTV & Surveillance' },
    { id: 'Access Control & Biometrics', label: 'Access Control & Biometrics' },
    { id: 'Entrance & Barrier Control', label: 'Entrance & Barrier Control' },
    { id: 'Inspection & Screening', label: 'Inspection & Screening' },
    { id: 'Fire & Safety', label: 'Fire & Safety' }
  ],

  products: [
    {
      id: 'zt-ipc4d-ir',
      sku: 'ZT-IPC4D-IR',
      name: '4MP Starlight AI IP Dome Camera',
      category: 'CCTV & Surveillance',
      brand: 'Hikvision Enterprise',
      image: 'assets/images/prod-dome-camera.jpg',
      shortDesc: 'IK10 vandal-resistant 4MP PoE dome camera with 120dB True WDR and AcuSense perimeter filtering for corporate lobbies and banks.',
      keySpecs: ['2560 × 1440 @ 30fps', '30m Smart EXIR Night Vision', 'IP67 Weatherproof & IK10'],
      toastSpecs: ['4MP WDR', '30m IR', 'IP67 & IK10'],
      features: [
        '1/2.7" progressive scan Starlight CMOS with 0.005 Lux ultra-low-light sensitivity',
        'Deep-learning human and vehicle classification cuts false perimeter alerts by 90%',
        'H.265+ smart compression slashes NVR storage and bandwidth consumption by up to 65%',
        'ONVIF Profile S/G/T compliant with microSD edge failover up to 256GB'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-IPC4D-IR' },
        { label: 'Resolution', value: '4MP (2560 × 1440) @ 30fps' },
        { label: 'Lens & FOV', value: '2.8mm Fixed (104° Horizontal FOV)' },
        { label: 'WDR & IR', value: '120dB True WDR, 30m Smart EXIR' },
        { label: 'Protection', value: 'IP67 Outdoor / IK10 Vandal-Proof' },
        { label: 'Power', value: 'PoE (IEEE 802.3af) / 12V DC' }
      ],
      featured: true
    },
    {
      id: 'zt-ipc8b-ai',
      sku: 'ZT-IPC8B-AI',
      name: '8MP 4K Motorized AI Bullet Camera',
      category: 'CCTV & Surveillance',
      brand: 'Axis Communications',
      image: 'assets/images/prod-bullet-camera.jpg',
      shortDesc: 'NDAA-compliant 4K UHD perimeter bullet camera featuring 2.8–12mm motorized autofocus lens and 60m long-range IR.',
      keySpecs: ['3840 × 2160 (4K) @ 30fps', '2.8–12mm Motorized AF Lens', '60m Long-Range Smart IR'],
      toastSpecs: ['4K UHD', 'Motorized AF', '60m IR'],
      features: [
        'Forensic 4K clarity engineered for factory perimeters, loading bays, and gatehouses',
        'Remote motorized zoom & autofocus calibrated directly from VMS console',
        'Built-in audio/alarm I/O for perimeter siren and strobe integration',
        'All-metal die-cast aluminum chassis built for monsoon & tropical heat'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-IPC8B-AI' },
        { label: 'Resolution', value: '8MP 4K UHD (3840 × 2160)' },
        { label: 'Optics', value: '2.8–12mm Motorized Varifocal (AF)' },
        { label: 'Night Vision', value: 'Up to 60m Smart IR' },
        { label: 'Protection', value: 'IP67 Weatherproof Metal Housing' },
        { label: 'Power', value: 'PoE+ (802.3at) / 12V DC' }
      ],
      featured: false
    },
    {
      id: 'zt-nvr32-pro',
      sku: 'ZT-NVR32-PRO',
      name: '32-Channel 4K Enterprise RAID NVR',
      category: 'CCTV & Surveillance',
      brand: 'Hikvision Enterprise',
      image: 'assets/images/prod-nvr.jpg',
      shortDesc: '2U rackmount 32-channel network video recorder with 8 hot-swap SATA bays, hardware RAID 5/6/10, and dual Gigabit NICs.',
      keySpecs: ['32 IP Channels (Up to 12MP)', '8 × SATA Bays (RAID 0/1/5/6/10)', '320 Mbps Incoming Bandwidth'],
      toastSpecs: ['32-Ch 12MP', 'RAID 5/10', '320 Mbps'],
      features: [
        'Supports up to 112TB enterprise surveillance storage with hot-spare failover',
        'Dual Gigabit RJ45 interfaces for isolated camera VLANs or load balancing',
        'Simultaneous 4K HDMI + VGA outputs for central security control rooms',
        '24/7 health monitoring via desktop VMS, web client, and mobile app'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-NVR32-PRO' },
        { label: 'Channels', value: '32 IP Channels (Up to 12MP)' },
        { label: 'Bandwidth', value: '320 Mbps In / 256 Mbps Out' },
        { label: 'Storage', value: '8 × SATA III Bays (Up to 14TB each)' },
        { label: 'RAID Levels', value: 'RAID 0, 1, 5, 6, 10' },
        { label: 'Form Factor', value: '2U 19-inch Rackmount Chassis' }
      ],
      featured: false
    },
    {
      id: 'zt-bio-f900',
      sku: 'ZT-BIO-F900',
      name: 'ZKTeco Visible-Light Face & Finger Terminal',
      category: 'Access Control & Biometrics',
      brand: 'ZKTeco',
      image: 'assets/images/prod-biometric-terminal.jpg',
      shortDesc: 'High-speed multi-biometric attendance and door controller with 10,000-face capacity, SilkID sensor, and live HR API sync.',
      keySpecs: ['10,000 Faces / Fingerprints', '< 0.3s Recognition Speed', 'ADMS & REST Payroll Sync'],
      toastSpecs: ['10K Faces', '< 0.3s Scan', 'HR API Sync'],
      features: [
        'Sub-0.3s Visible Light facial recognition eliminates factory shift-change queues',
        'Anti-spoofing liveness detection blocks photo, video, and mask spoofs',
        'Multi-modal verification: Face, SilkID Fingerprint, RFID/Mifare Card & PIN',
        'Built-in relay & Wiegand port links directly to magnetic locks and turnstiles'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-BIO-F900' },
        { label: 'Display', value: '5-inch IPS Capacitive Touchscreen' },
        { label: 'Capacity', value: '10,000 Faces / 10,000 Fingerprints / 200,000 Logs' },
        { label: 'Distance', value: '0.5m – 2.5m Wide-Angle Dual IR Camera' },
        { label: 'Network', value: 'TCP/IP LAN, Wi-Fi, RS485, USB Host' },
        { label: 'Software', value: 'ZKBioTime, ADMS Cloud Push, ERP API' }
      ],
      featured: true
    },
    {
      id: 'zt-bio-p500',
      sku: 'ZT-BIO-P500',
      name: 'Suprema Touchless Palm & RFID Terminal',
      category: 'Access Control & Biometrics',
      brand: 'Suprema',
      image: 'assets/images/prod-palm-terminal.jpg',
      shortDesc: '100% contactless infrared palm vein and dual-frequency RFID attendance terminal built for hospitals, pharma, and corporate offices.',
      keySpecs: ['3,000 Palms / 5,000 RFID Cards', '100% Touchless NIR Sensor', '4-Hour Built-In Li-ion Backup'],
      toastSpecs: ['NIR Palm', 'Touchless', '4h Battery'],
      features: [
        'Subsurface palm vein biometrics unaffected by wet, scarred, or gloved hands',
        'Dual 125kHz EM & 13.56MHz Mifare/DESFire RFID card support',
        'Optional 4G LTE module for distributed regional sites without LAN',
        'Internal 2,600mAh Li-ion backup battery maintains logging during grid outages'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-BIO-P500' },
        { label: 'Biometrics', value: 'Contactless NIR Palm Vein + Face' },
        { label: 'Capacity', value: '3,000 Palms / 5,000 Cards / 150,000 Logs' },
        { label: 'Connectivity', value: 'Ethernet, Wi-Fi, Optional 4G LTE' },
        { label: 'Battery', value: 'Internal 2,600mAh (Up to 4 Hours)' },
        { label: 'Enclosure', value: 'Slim Wall-Mount (168 × 125 × 28 mm)' }
      ],
      featured: false
    },
    {
      id: 'zt-fb-300',
      sku: 'ZT-FB-300',
      name: 'SUS304 Optical Flap Barrier Turnstile',
      category: 'Entrance & Barrier Control',
      brand: 'ZKTeco',
      image: 'assets/images/prod-flap-turnstile.jpg',
      shortDesc: 'Brushed stainless steel dual-lane flap barrier gate with 6-pair IR anti-tailgating sensors and fire-alarm auto retraction.',
      keySpecs: ['35–40 Persons / Minute', '6-Pair Anti-Tailgate IR Array', 'SUS304 Brushed Steel'],
      toastSpecs: ['40 PPM', '6-Pair IR', 'SUS304 Steel'],
      features: [
        'Marine-grade SUS304 stainless steel housing with tempered acrylic wings',
        'Universal mounting deck for RFID readers, QR scanners, and facial terminals',
        'Crisp top-mounted LED directional lane arrows for smooth lobby traffic flow',
        'Fail-safe fire alarm interface opens all lanes immediately on emergency trigger'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-FB-300' },
        { label: 'Chassis', value: '1.5mm SUS304 Brushed Stainless Steel' },
        { label: 'Lane Width', value: '550mm Standard (900mm ADA Available)' },
        { label: 'Throughput', value: '35 – 40 Persons / Minute' },
        { label: 'Sensors', value: '6 Pairs Anti-Tailgating & Anti-Pinch IR' },
        { label: 'Emergency', value: 'Auto-Open Wings on Power/Fire Trigger' }
      ],
      featured: true
    },
    {
      id: 'zt-bg-400',
      sku: 'ZT-BG-400',
      name: 'UHF RFID High-Speed Boom Barrier Gate',
      category: 'Entrance & Barrier Control',
      brand: 'ZKTeco',
      image: 'assets/images/prod-barrier-gate.jpg',
      shortDesc: 'Brushless 24V DC vehicle boom barrier with 1.5s–6s lifting speed, LED octagonal arm, and ANPR / UHF RFID compatibility.',
      keySpecs: ['1.5s – 6.0s Brushless Servo', '4.5m Telescopic LED Arm', '3M+ Cycle Lifespan'],
      toastSpecs: ['1.5s Lift', 'UHF RFID', 'IP54 Servo'],
      features: [
        'Auto-reverse obstacle bounce-back protects vehicles from accidental arm drops',
        'Supports inductive loop detectors, IR photocells, UHF RFID, and ANPR cameras',
        'IP54 powder-coated 2mm cold-rolled steel cabinet built for all-weather gates',
        'Includes manual clutch release and 2 × 433MHz rolling-code remotes'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-BG-400' },
        { label: 'Arm Length', value: '4.5m Telescopic (Configurable 3m–6m)' },
        { label: 'Speed', value: '1.5s – 6.0s Programmable Brushless Servo' },
        { label: 'MTBF', value: '3,000,000+ Operations' },
        { label: 'Protection', value: 'IP54 Outdoor Cabinet (-25°C to +65°C)' },
        { label: 'Power', value: '220V AC / 24V DC Brushless Drive (140W)' }
      ],
      featured: false
    },
    {
      id: 'zt-asd-200',
      sku: 'ZT-ASD-200',
      name: 'Automatic Sliding Glass Door Operator',
      category: 'Entrance & Barrier Control',
      brand: 'Zarif AutoEntry',
      image: 'assets/images/prod-sliding-door.jpg',
      shortDesc: 'Whisper-quiet (< 50 dB) brushless DC bi-parting glass door operator rated for 2 × 120 kg leaves with microwave radar & safety beam.',
      keySpecs: ['2 × 120 kg Bi-Parting Leaves', '< 50 dB Brushless DC Motor', '1,000,000+ Tested Cycles'],
      toastSpecs: ['2×120 kg', '< 50 dB', '1M Cycles'],
      features: [
        'Dual microwave motion radars + infrared safety light curtain prevent pinching',
        '5-mode key selector: Auto, Hold Open, Exit Only, Partial Open, Locked',
        'Dry-contact integration with biometric terminals and building fire-alarm panels',
        'Optional UPS backup battery ensures continuous entrance flow during power cuts'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-ASD-200' },
        { label: 'Configuration', value: 'Single (1 × 150kg) or Bi-Parting (2 × 120kg)' },
        { label: 'Track Length', value: '4,200mm Extruded Aluminum (Customizable)' },
        { label: 'Motor', value: '24V DC 75W Brushless Worm-Gear' },
        { label: 'Speed', value: '250 – 550 mm/s Microprocessor Adjustable' },
        { label: 'Lifecycle', value: '> 1,000,000 Opening/Closing Cycles' }
      ],
      featured: true
    },
    {
      id: 'zt-swg-150',
      sku: 'ZT-SWG-150',
      name: 'Automatic Heavy-Duty Swing Door Opener',
      category: 'Entrance & Barrier Control',
      brand: 'Zarif AutoEntry',
      image: 'assets/images/prod-swing-door.jpg',
      shortDesc: 'Retrofittable electro-mechanical swing door operator for hospital ICUs, cleanrooms, and executive suites up to 150 kg.',
      keySpecs: ['Up to 150 kg / 1,400 mm Leaf', 'Touchless Wave Sensors Incl.', 'Push & Go Smart Assist'],
      toastSpecs: ['150 kg Leaf', 'Wave Sensor', 'Push & Go'],
      features: [
        'Retrofits onto existing timber, aluminum, or steel doors in hours',
        'Includes 2 × wireless stainless wave-to-open IR wall switches',
        'Electronic wind-load compensation ensures positive latching in pressurized halls',
        'Reverts smoothly to manual operation in the event of a power outage'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-SWG-150' },
        { label: 'Door Capacity', value: 'Up to 150 kg / 1,400mm Width' },
        { label: 'Opening Angle', value: '80° – 115° Programmable' },
        { label: 'Sensors', value: '2 × Wave-to-Open IR Switches Included' },
        { label: 'Lock Output', value: '24V Output for Maglock / Electric Strike' },
        { label: 'Acoustic Level', value: '< 48 dB Quiet Operation' }
      ],
      featured: false
    },
    {
      id: 'zt-rsd-600',
      sku: 'ZT-RSD-600',
      name: 'High-Speed Industrial Roll-Up Door Drive',
      category: 'Entrance & Barrier Control',
      brand: 'Zarif AutoEntry',
      image: 'assets/images/prod-rollup-door.jpg',
      shortDesc: 'VFD servo motor and IP65 digital PLC cabinet for high-speed warehouse PVC/shutter doors supporting 800+ daily cycles.',
      keySpecs: ['0.8 – 1.5 m/s Lift Speed', '85 N·m Servo Drive (25 m²)', 'IP65 PLC Inverter Panel'],
      toastSpecs: ['1.5 m/s VFD', '85 N·m Servo', 'IP65 PLC'],
      features: [
        'Soft-start & gentle-braking inverter preserves cleanroom & cold-storage air',
        'Supports vehicle loop detectors, radar sensors, and air-lock interlocking',
        'Absolute rotary encoder eliminates limit-switch drift over high cycle counts',
        'Integrated mechanical hand-crank override for emergency grid outages'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-RSD-600' },
        { label: 'Motor Power', value: '0.75 kW / 1.5 kW Industrial Servo' },
        { label: 'Rated Torque', value: '85 N·m (Doors up to 25 m²)' },
        { label: 'Opening Speed', value: '0.8 – 1.5 m/s VFD Adjustable' },
        { label: 'Control Panel', value: 'IP65 PLC Cabinet with E-Stop' },
        { label: 'Duty Cycle', value: 'S3 High-Frequency (800+ Cycles/Day)' }
      ],
      featured: false
    },
    {
      id: 'zt-xray-6550',
      sku: 'ZT-XRAY-6550',
      name: 'Dual-Energy X-Ray Baggage Scanner',
      category: 'Inspection & Screening',
      brand: 'ZKTeco',
      image: 'assets/images/prod-xray-scanner.svg',
      shortDesc: '650 × 500 mm tunnel dual-energy X-ray parcel and luggage screening system with atomic-number material discrimination.',
      keySpecs: ['650 × 500 mm Tunnel Aperture', '38mm Steel Penetration', '4-Color Material Imaging'],
      toastSpecs: ['Dual-Energy', '38mm Steel', '4-Color AI'],
      features: [
        'Dual-energy detector color-codes organic, inorganic, and metallic threats in real time',
        'Automated Threat Image Projection (TIP) & high-density explosive/narcotics alerts',
        'Low radiation leakage (< 0.1 µSv/h) certified for corporate lobbies, airports & ministries',
        'Includes dual 21.5" Full-HD operator monitors and lockable control console'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-XRAY-6550' },
        { label: 'Tunnel Size', value: '650 mm (W) × 500 mm (H)' },
        { label: 'Conveyor Speed / Load', value: '0.22 m/s | 170 kg Evenly Distributed' },
        { label: 'Steel Penetration', value: '38 mm Typical (160kV Generator)' },
        { label: 'Wire Resolution', value: '40 AWG Guaranteed' },
        { label: 'Radiation Safety', value: '< 0.1 µSv/h at 5cm (CE / FDA Compliant)' }
      ],
      featured: true
    },
    {
      id: 'zt-fire-en54',
      sku: 'ZT-FIRE-EN54',
      name: 'EN54 Addressable Fire Alarm & Suppression Panel',
      category: 'Fire & Safety',
      brand: 'Honeywell Fire & BMS',
      image: 'assets/images/prod-fire-panel.svg',
      shortDesc: '2-to-4 loop addressable intelligent fire control panel with Accord/RSC compliance, smoke/heat loops, and door-release relays.',
      keySpecs: ['2–4 Addressable Loops (500+ Pts)', 'EN54-2 & EN54-4 Certified', 'Auto Door & HVAC Shutdown'],
      toastSpecs: ['EN54-2/4', '508 Points', 'Accord Ready'],
      features: [
        'Pinpoints exact floor & detector address on backlit LCD within 2 seconds',
        'Programmable cause-and-effect triggers unlock turnstiles & fire doors automatically',
        'Supports optical smoke, rate-of-rise heat, beam detectors, and manual call points',
        'Dual 24V SLA backup batteries sustain 72-hour standby + 30-min alarm load'
      ],
      specs: [
        { label: 'Model / SKU', value: 'ZT-FIRE-EN54' },
        { label: 'Loop Capacity', value: '2 to 4 Loops (Up to 508 Addressable Devices)' },
        { label: 'Certification', value: 'EN54-2, EN54-4, Accord/RSC Compliant' },
        { label: 'Relay Outputs', value: '4 × Sounder Circuits + Fire/Fault/Door Relays' },
        { label: 'Event Log', value: '10,000 Non-Volatile Alarm & Fault Records' },
        { label: 'Battery Backup', value: '2 × 12V 17Ah SLA Internal Charger' }
      ],
      featured: true
    }
  ],

  /**
   * 9. Navbar Split-Panel Hover-Toast Mega-Menus (Solutions & Products)
   * Keeps left menu items, overview text, highlights, thumbnails, and CTAs centralized.
   */
  megaMenus: {
    solutions: [
      {
        id: 'sol-surveillance',
        icon: 'bi-camera-video',
        label: 'CCTV & AI Video Surveillance',
        tagline: '4K IP Optics & VMS Control Rooms',
        image: 'assets/img/hero/hero-surveillance-vms.jpg',
        fallbackImage: 'assets/images/prod-dome-camera.jpg',
        overview:
          'Turnkey IP surveillance architectures combining vandal-proof 4K cameras, multi-screen VMS walls, and hardware RAID NVRs for banks, factories, and campuses.',
        highlights: ['AcuSense AI Analytics', '120dB True WDR', '90-Day RAID Storage'],
        ctaLabel: 'Explore Surveillance',
        ctaHref: 'index.html#services'
      },
      {
        id: 'sol-biometrics',
        icon: 'bi-person-bounding-box',
        label: 'Access Control & Time Attendance',
        tagline: 'Touchless Biometrics & HR Sync',
        image: 'assets/images/prod-biometric-terminal.jpg',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        overview:
          'Eliminate shift-change queues and buddy punching with sub-0.3s Visible-Light facial terminals, palm vein scanners, and automated ERP/payroll API sync.',
        highlights: ['< 0.3s Face Recognition', 'Palm & RFID Readers', 'SAP / HR Webhook Sync'],
        ctaLabel: 'View Biometric Products',
        ctaHref: 'products.html?category=Access+Control+%26+Biometrics'
      },
      {
        id: 'sol-entrance',
        icon: 'bi-shield-check',
        label: 'Turnstiles, Gates & Screening',
        tagline: 'Perimeter & Lobby Entry Automation',
        image: 'assets/img/hero/hero-access-turnstiles.jpg',
        fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
        overview:
          'High-throughput SUS304 optical flap turnstiles, 1.5s UHF RFID boom barriers, automatic glass doors, and dual-energy X-ray baggage screening.',
        highlights: ['SUS304 Speed Gates', '1.5s Boom Barriers', 'Dual-Energy X-Ray'],
        ctaLabel: 'View Entrance Hardware',
        ctaHref: 'products.html?category=Entrance+%26+Barrier+Control'
      },
      {
        id: 'sol-fire',
        icon: 'bi-fire',
        label: 'Fire Safety & Life Protection',
        tagline: 'EN54 & Accord/RSC Compliance',
        image: 'assets/images/prod-fire-panel.svg',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        overview:
          'Intelligent addressable fire detection panels, clean-agent rack suppression, hypoxic FirePASS systems, and automated emergency door release.',
        highlights: ['EN54-2/4 Certified', 'Clean-Agent Suppression', 'Auto Turnstile Release'],
        ctaLabel: 'View Fire & Safety',
        ctaHref: 'products.html?category=Fire+%26+Safety'
      },
      {
        id: 'sol-cyber',
        icon: 'bi-hdd-network',
        label: 'Networking & Cybersecurity',
        tagline: 'SOC, SASE & Data Center Core',
        image: 'assets/img/hero/hero-network-rack.jpg',
        fallbackImage: 'assets/images/prod-nvr.jpg',
        overview:
          'Enterprise next-gen firewalls, autonomous XDR endpoint protection, zero-trust SASE, core fiber switching, and ransomware-proof immutable backups.',
        highlights: ['Palo Alto & Fortinet', 'Cisco & Aruba Fabrics', 'Rubrik Immutable Backup'],
        ctaLabel: 'View Security Vendors',
        ctaHref: 'vendors.html?category=Detection+%26+Response'
      },
      {
        id: 'sol-iot',
        icon: 'bi-cpu',
        label: 'IoT Sensing & Smart Buildings',
        tagline: 'Connected Metering & Telemetry',
        image: 'assets/img/hero/hero-iot-metering.jpg',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        overview:
          'Real-time monitoring of 3-phase electricity, water flow, cold-chain storage, and cleanroom air quality over LoRaWAN, NB-IoT, and edge-to-cloud dashboards.',
        highlights: ['LoRaWAN & NB-IoT', 'Smart Utility Meters', 'Cold-Chain Alerting'],
        ctaLabel: 'Explore IoT Platform',
        ctaHref: 'iot.html'
      }
    ],
    products: [
      {
        id: 'prod-cat-cctv',
        icon: 'bi-camera-video',
        label: 'CCTV & Surveillance',
        tagline: 'IP Cameras & Enterprise RAID NVRs',
        image: 'assets/img/hero/hero-surveillance-vms.jpg',
        fallbackImage: 'assets/images/prod-dome-camera.jpg',
        overview:
          'Commercial 4MP Starlight dome cameras, 8MP 4K motorized perimeter bullets, and 32-channel 2U RAID network video recorders built for 24/7 clarity.',
        highlights: ['ZT-IPC4D-IR Dome', 'ZT-IPC8B-AI 4K Bullet', 'ZT-NVR32-PRO RAID'],
        ctaLabel: 'Explore Category',
        ctaHref: 'products.html?category=CCTV+%26+Surveillance'
      },
      {
        id: 'prod-cat-biometrics',
        icon: 'bi-fingerprint',
        label: 'Access Control & Biometrics',
        tagline: 'Facial, Palm & RFID Attendance',
        image: 'assets/images/prod-biometric-terminal.jpg',
        fallbackImage: 'assets/images/prod-palm-terminal.jpg',
        overview:
          'Contactless Visible-Light face recognition and NIR palm-vein terminals supporting 10,000+ users, liveness anti-spoofing, and instant HR/ERP synchronization.',
        highlights: ['ZT-BIO-F900 Face ID', 'ZT-BIO-P500 Palm', 'ADMS Cloud Push'],
        ctaLabel: 'Explore Category',
        ctaHref: 'products.html?category=Access+Control+%26+Biometrics'
      },
      {
        id: 'prod-cat-entrance',
        icon: 'bi-door-open',
        label: 'Entrance & Barrier Control',
        tagline: 'Turnstiles, Auto Doors & Boom Gates',
        image: 'assets/img/hero/hero-access-turnstiles.jpg',
        fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
        overview:
          'Brushed SUS304 optical flap turnstiles, brushless sliding & swing door operators, high-speed industrial roll-up drives, and 1.5s UHF RFID boom barriers.',
        highlights: ['ZT-FB-300 Flap Gate', 'ZT-ASD-200 Auto Door', 'ZT-BG-400 Boom Gate'],
        ctaLabel: 'Explore Category',
        ctaHref: 'products.html?category=Entrance+%26+Barrier+Control'
      },
      {
        id: 'prod-cat-screening',
        icon: 'bi-upc-scan',
        label: 'Inspection & Screening',
        tagline: 'Dual-Energy X-Ray Baggage Scanners',
        image: 'assets/images/prod-xray-scanner.svg',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        overview:
          'High-penetration dual-energy X-ray parcel and luggage screening systems with 4-color atomic material discrimination for corporate towers and ministries.',
        highlights: ['ZT-XRAY-6550 Scanner', '38mm Steel Penetration', '4-Color Material AI'],
        ctaLabel: 'Explore Category',
        ctaHref: 'products.html?category=Inspection+%26+Screening'
      },
      {
        id: 'prod-cat-fire',
        icon: 'bi-fire',
        label: 'Fire & Safety',
        tagline: 'Addressable Fire Panels & Suppression',
        image: 'assets/images/prod-fire-panel.svg',
        fallbackImage: 'assets/images/hero-security-suite.jpg',
        overview:
          'EN54-certified 2-to-4 loop addressable fire control panels with optical smoke loops, 72-hour battery backup, and automated emergency door-release relays.',
        highlights: ['ZT-FIRE-EN54 Panel', '508 Addressable Pts', 'Accord/RSC Compliant'],
        ctaLabel: 'Explore Category',
        ctaHref: 'products.html?category=Fire+%26+Safety'
      }
    ]
  }
};
