/**
 * ============================================================================
 * Zarif Technology — Global Vendors & Authorized OEM Directory (data-vendors.js)
 * Split data module cleanly separated for standalone / Django template reuse.
 * ============================================================================
 */

window.ZT_DATA = window.ZT_DATA || {};

window.ZT_DATA.vendorCategories = [
  { id: 'all', label: 'All' },
  { id: 'Detection & Response', label: 'Detection & Response' },
  { id: 'Network Security & SASE', label: 'Network Security & SASE' },
  { id: 'Application & Data Security', label: 'Application & Data Security' },
  { id: 'Vulnerability & Threat Intelligence', label: 'Vulnerability & Threat Intelligence' },
  { id: 'Networking & Infrastructure', label: 'Networking & Infrastructure' },
  { id: 'Cloud, Data & DevSecOps', label: 'Cloud, Data & DevSecOps' },
  { id: 'AV, Surveillance & IoT Security', label: 'AV, Surveillance & IoT Security' },
  { id: 'Inspection & Screening', label: 'Inspection & Screening' },
  { id: 'LED Display & Conferencing', label: 'LED Display & Conferencing' },
  { id: 'AI & IoT', label: 'AI & IoT' },
  { id: 'Fire Safety & Environment', label: 'Fire Safety & Environment' }
];

window.ZT_DATA.vendors = [
  // Inspection & Screening (Authorized Distributor Highlight)
  {
    id: 'vita-inspection',
    name: 'Vita Inspection Systems',
    category: 'Inspection & Screening',
    domain: 'vitasecurity.com',
    url: 'https://www.vitasecurity.com/',
    logo: 'https://logo.clearbit.com/vitasecurity.com',
    summary: 'Authorized distributor for Vita dual-energy X-ray baggage scanners, 33-zone walkthrough metal detectors, UVSS & ETD.',
    featured: true
  },

  // LED Display & Conferencing
  {
    id: 'maxhub',
    name: 'MAXHUB',
    category: 'LED Display & Conferencing',
    domain: 'maxhub.com',
    url: 'https://www.maxhub.com/',
    logo: 'https://logo.clearbit.com/maxhub.com',
    summary: 'Commercial 4K Interactive Flat Panels, all-in-one fine-pitch LED walls, and AI boardroom conferencing bars.',
    featured: true
  },
  {
    id: 'absen',
    name: 'Absen LED',
    category: 'LED Display & Conferencing',
    domain: 'absen.com',
    url: 'https://www.absen.com/',
    logo: 'https://logo.clearbit.com/absen.com',
    summary: 'Ultra-fine-pitch indoor COB MicroLED cabinets, IP65 outdoor DOOH billboards, and LCD video wall arrays.',
    featured: false
  },
  {
    id: 'yealink',
    name: 'Yealink',
    category: 'LED Display & Conferencing',
    domain: 'yealink.com',
    url: 'https://www.yealink.com/',
    logo: 'https://logo.clearbit.com/yealink.com',
    summary: 'Enterprise audio & video conferencing bars, Dante ceiling microphone arrays, and 4K optical tracking PTZ cameras.',
    featured: false
  },
  {
    id: 'bosch-conferencing',
    name: 'Bosch Conferencing',
    category: 'LED Display & Conferencing',
    domain: 'boschsecurity.com',
    url: 'https://www.boschsecurity.com/',
    logo: 'https://logo.clearbit.com/boschsecurity.com',
    summary: 'DICENTIS IP-based digital discussion systems, chairman/delegate gooseneck units, and simultaneous interpretation.',
    featured: false
  },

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
    featured: false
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

  // AV, Surveillance & IoT Security (7)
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
    summary: 'Visible-light facial attendance terminals, optical flap turnstiles, tripod gates, and swing barriers.',
    featured: true
  },
  {
    id: 'suprema',
    name: 'Suprema',
    category: 'AV, Surveillance & IoT Security',
    domain: 'supremainc.com',
    url: 'https://www.supremainc.com/',
    logo: 'https://logo.clearbit.com/supremainc.com',
    summary: 'Enterprise BioStar 2 access controllers, NIR palm vein readers, and IP67 outdoor biometric terminals.',
    featured: false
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
];
