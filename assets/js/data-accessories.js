/**
 * ============================================================================
 * Zarif Technology — Security & AV Accessories Catalog (data-accessories.js)
 * Dedicated inventory of switches, cabling, PSUs, mounts, locks, RFID, & AV extenders.
 * ============================================================================
 */

window.ZT_DATA = window.ZT_DATA || {};

window.ZT_DATA.accessoryCategories = [
  { id: 'all', label: 'All Accessories' },
  { id: 'PoE Switches & Networking', label: 'PoE Switches & Networking' },
  { id: 'Cat6 / Fiber Cabling', label: 'Cat6 / Fiber Cabling' },
  { id: 'Power Supply Units', label: 'Power Supply Units' },
  { id: 'Mounts & Brackets', label: 'Mounts & Brackets' },
  { id: 'Locks & Exit Controls', label: 'Locks & Exit Controls' },
  { id: 'RFID Cards & Tags', label: 'RFID Cards & Tags' },
  { id: 'HDMI / AV Extenders', label: 'HDMI / AV Extenders' }
];

window.ZT_DATA.accessories = [
  {
    id: 'acc-poe-24g',
    sku: 'ZT-SW-24GP4S',
    name: '24-Port Gigabit L2+ PoE+ Switch (4 × 10G SFP+)',
    category: 'PoE Switches & Networking',
    brand: 'Zarif NetCore',
    image: 'assets/images/prod-poe-switch.svg',
    fallbackImage: 'assets/images/prod-nvr.jpg',
    shortDesc: '370W total PoE+ budget managed rackmount switch with 6kV lightning protection, CCTV VLAN mode, and 250m long-range PoE.',
    keySpecs: ['24 × GbE PoE+ (370W)', '4 × 10G SFP+ Fiber Uplinks', '6kV Surge & Watchdog PoE'],
    toastSpecs: ['370W PoE+', '4×10G SFP+', '250m Ext'],
    features: [
      'IEEE 802.3af/at compliant up to 30W per port for PTZ & AI cameras',
      'Hardware PoE Watchdog automatically reboots frozen IP cameras',
      'DIP-switch Extend Mode drives PoE transmission up to 250m over Cat6',
      '4 × 10GbE SFP+ fiber uplink slots for NVR core aggregation'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-SW-24GP4S' },
      { label: 'Downlink Ports', value: '24 × 10/100/1000Mbps PoE+' },
      { label: 'Uplink Ports', value: '4 × 10Gbps SFP+ Fiber Slots' },
      { label: 'PoE Power Budget', value: '370W Total (30W Max/Port)' },
      { label: 'Surge Immunity', value: '6kV Port & Power Lightning Protection' }
    ],
    featured: true
  },
  {
    id: 'acc-poe-8g',
    sku: 'ZT-SW-8GP2S-IND',
    name: '8-Port Industrial DIN-Rail Hi-PoE Switch',
    category: 'PoE Switches & Networking',
    brand: 'Zarif NetCore',
    image: 'assets/images/prod-poe-switch.svg',
    fallbackImage: 'assets/images/prod-nvr.jpg',
    shortDesc: 'IP40 fanless aluminum -40°C to +75°C hardened PoE++ switch with dual redundant DC inputs and 2 × Gigabit SFP ports.',
    keySpecs: ['8 × GbE PoE (2 × 90W bt)', '-40°C to +75°C Industrial', 'Dual 48–57V Redundant Input'],
    toastSpecs: ['90W PoE++', 'DIN-Rail', '-40~75°C'],
    features: [
      'Ports 1–2 deliver 90W IEEE 802.3bt Hi-PoE for laser PTZ & outdoor enclosures',
      'ERPS sub-20ms ring protection for perimeter fiber loops',
      'Fanless ribbed aluminum heatsink engineered for roadside junction boxes'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-SW-8GP2S-IND' },
      { label: 'PoE Standard', value: 'IEEE 802.3af/at/bt (240W Budget)' },
      { label: 'Operating Temp', value: '-40°C to +75°C (IP40 Enclosure)' },
      { label: 'Mounting', value: '35mm Industrial DIN-Rail' }
    ],
    featured: true
  },
  {
    id: 'acc-cat6a-cable',
    sku: 'ZT-CBL-CAT6A-305',
    name: 'Cat6A S/FTP Shielded Pure Copper Cable (305m)',
    category: 'Cat6 / Fiber Cabling',
    brand: 'CommScope / Panduit',
    image: 'assets/img/hero/hero-network-rack.jpg',
    fallbackImage: 'assets/images/prod-poe-switch.svg',
    shortDesc: '23AWG solid bare oxygen-free copper Cat6A 10Gbps cable with LSZH fire-retardant jacket and Fluke DSX-8000 certification.',
    keySpecs: ['23AWG Solid Bare Copper', '10Gbps @ 500MHz Certified', 'LSZH Flame Retardant Jacket'],
    toastSpecs: ['23AWG Cu', '10Gbps', 'LSZH 305m'],
    features: [
      'Individual foil-shielded pairs + overall braid eliminate EMI near factory machinery',
      'Low voltage drop preserves full 802.3at PoE+ wattage over 100m runs',
      'Low-Smoke Zero-Halogen (IEC 60332-1) jacket compliant for commercial risers'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-CBL-CAT6A-305' },
      { label: 'Conductor', value: '23AWG Solid Bare Copper (0.57mm)' },
      { label: 'Shielding', value: 'S/FTP Foil + Braided Screen' },
      { label: 'Spool Length', value: '305m (1,000 ft) Wooden Drum' }
    ],
    featured: true
  },
  {
    id: 'acc-fiber-os2',
    sku: 'ZT-FBR-12C-ARM',
    name: '12-Core Armored Single-Mode OS2 Fiber Optic Cable',
    category: 'Cat6 / Fiber Cabling',
    brand: 'Corning / Zarif Fiber',
    image: 'assets/img/hero/hero-network-rack.jpg',
    fallbackImage: 'assets/images/prod-poe-switch.svg',
    shortDesc: 'Corrugated steel tape armored 9/125µm OS2 outdoor/duct fiber cable engineered for multi-building campus CCTV backbones.',
    keySpecs: ['12-Core 9/125µm OS2', 'Corrugated Steel Armor', 'UV & Rodent Resistant PE'],
    toastSpecs: ['12-Core OS2', 'Steel Armor', '20km Reach'],
    features: [
      'Water-blocking gel-filled loose tube withstands underground conduit flooding',
      'Dual steel-wire strength members allow aerial or direct-burial deployment',
      'Supports 10G/40G SFP+ transceivers across factory & campus perimeters'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-FBR-12C-ARM' },
      { label: 'Fiber Grade', value: 'G.652.D Single-Mode (9/125 µm)' },
      { label: 'Attenuation', value: '≤ 0.35 dB/km @ 1310nm' },
      { label: 'Armor Layer', value: 'Corrugated Steel Tape (CST)' }
    ],
    featured: false
  },
  {
    id: 'acc-psu-ups12v',
    sku: 'ZT-PSU-12V10A-UPS',
    name: '12V 10A Din-Box Access Control UPS Power Supply',
    category: 'Power Supply Units',
    brand: 'Zarif PowerGuard',
    image: 'assets/images/prod-fire-panel.svg',
    fallbackImage: 'assets/images/prod-poe-switch.svg',
    shortDesc: 'Lockable steel enclosure 12V DC 10A switched-mode PSU with automatic SLA battery charger, fire-alarm cut-off, and NO/NC relays.',
    keySpecs: ['12V DC / 10A Filtered Output', '7Ah SLA Auto-Switch UPS', 'Fire Alarm Drop-Out Input'],
    toastSpecs: ['12V 10A', 'Battery UPS', 'Fire Relay'],
    features: [
      'Zero-ms transfer to 12V 7Ah SLA backup battery keeps doors & biometric terminals online',
      'Dedicated fire-panel trigger cuts maglock power safely during evacuations',
      'Adjustable 0–15s door release delay timer built into controller PCB'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-PSU-12V10A-UPS' },
      { label: 'AC Input', value: '110V–240V AC 50/60Hz' },
      { label: 'DC Output', value: '12V–14V DC Adjustable, 10A Max' },
      { label: 'Battery Bay', value: 'Holds 1 × 12V 7Ah/9Ah SLA Battery' }
    ],
    featured: true
  },
  {
    id: 'acc-psu-18ch',
    sku: 'ZT-PSU-18CH-20A',
    name: '18-Channel 12V 20A PTC Protected CCTV Power Box',
    category: 'Power Supply Units',
    brand: 'Zarif PowerGuard',
    image: 'assets/images/prod-poe-switch.svg',
    fallbackImage: 'assets/images/prod-nvr.jpg',
    shortDesc: 'Metal key-locked 18-output 12V DC distribution PSU with individual auto-resetting PTC fuses and LED status indicators.',
    keySpecs: ['18 Independent PTC Outputs', '20A Total (240W) Regulated', 'Surge & Short Protection'],
    toastSpecs: ['18-Channel', '20A / 240W', 'Auto PTC'],
    features: [
      'Isolated PTC fuse on each camera channel prevents one short from downing other feeds',
      'Front LED panel identifies faulty or open camera lines instantly',
      'Filtered low-ripple power eliminates video ground-loop hum'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-PSU-18CH-20A' },
      { label: 'Outputs', value: '18 × 12V DC Terminal Blocks (1.1A PTC each)' },
      { label: 'Total Output', value: '20A Continuous (240W)' },
      { label: 'Enclosure', value: 'Wall-Mount Steel Box with Key Lock' }
    ],
    featured: false
  },
  {
    id: 'acc-mount-wall',
    sku: 'ZT-MNT-WBM-IP67',
    name: 'Heavy-Duty Aluminum CCTV Wall & Pole Mount Kit',
    category: 'Mounts & Brackets',
    brand: 'Hikvision / Zarif Mounts',
    image: 'assets/images/prod-dome-camera.jpg',
    fallbackImage: 'assets/images/prod-bullet-camera.jpg',
    shortDesc: 'Die-cast aluminum alloy waterproof junction box wall-arm and stainless steel pole-strap mount kit rated for up to 15 kg.',
    keySpecs: ['Die-Cast Aluminum + SUS304', 'Concealed IP66 Cable Bay', 'Universal Dome & PTZ Fit'],
    toastSpecs: ['Die-Cast Al', '15 kg Load', 'IP66 Box'],
    features: [
      'Conceals RJ45 PoE baluns & waterproof glands safely inside sealed rear chamber',
      'Includes 3 × SUS304 stainless steel bands for light poles up to 200mm diameter',
      'Powder-coated anti-corrosion finish built for coastal Chattogram humidity'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-MNT-WBM-IP67' },
      { label: 'Material', value: 'ADC12 Aluminum Alloy & SUS304 Straps' },
      { label: 'Load Rating', value: 'Up to 15 kg Camera + Housing' },
      { label: 'Compatibility', value: 'Hikvision, Dahua, Axis Dome & PTZ' }
    ],
    featured: true
  },
  {
    id: 'acc-lock-em280',
    sku: 'ZT-LCK-EM280LED',
    name: '280kg (600 lbs) Single-Door Magnetic Lock + ZL Bracket',
    category: 'Locks & Exit Controls',
    brand: 'ZKTeco',
    image: 'assets/images/prod-poe-switch.svg',
    fallbackImage: 'assets/images/prod-sliding-door.jpg',
    shortDesc: 'Fail-safe anodized aluminum 280kg holding-force electromagnetic lock with dual-color LED status sensor and door-open signal.',
    keySpecs: ['280 kg (600 lbs) Holding Force', '12V / 24V Dual Voltage', 'Door Status & LED Feedback'],
    toastSpecs: ['280kg Force', 'LED Status', 'ZL Included'],
    features: [
      'Zero residual magnetism design allows instant silent release on valid badge/fire trigger',
      'Built-in MOV surge suppression & Hall-effect bond sensor for controller telemetry',
      'Includes anodized Z & L brackets for inward-opening wood, aluminum, or fire doors'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-LCK-EM280LED' },
      { label: 'Holding Force', value: '280 kg (600 lbs)' },
      { label: 'Voltage / Current', value: '12V DC @ 500mA / 24V DC @ 250mA' },
      { label: 'Brackets', value: 'ZL & U Frameless Glass Options' }
    ],
    featured: true
  },
  {
    id: 'acc-exit-ir',
    sku: 'ZT-EXT-IR304',
    name: 'SUS304 Touchless Infrared Wave-to-Open Exit Button',
    category: 'Locks & Exit Controls',
    brand: 'ZKTeco',
    image: 'assets/images/prod-poe-switch.svg',
    fallbackImage: 'assets/images/prod-biometric-terminal.jpg',
    shortDesc: 'Stainless steel faceplate contactless IR proximity exit switch with dual blue/green LED ring and 10cm detection range.',
    keySpecs: ['Touchless IR (5–15cm)', 'SUS304 Steel Faceplate', 'NO / NC / COM Dry Relay'],
    toastSpecs: ['No-Touch IR', 'Dual LED', '500K Cycles'],
    features: [
      'Hygienic hands-free activation ideal for hospitals, pharma cleanrooms, and offices',
      'LED halo shifts from standby blue to green upon hand wave trigger',
      'Standard 86 × 86mm flush mount fits standard electrical backboxes'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-EXT-IR304' },
      { label: 'Detection Range', value: '5 – 15 cm Adjustable IR Proximity' },
      { label: 'Contact Rating', value: '3A @ 12–24V DC (NO/NC/COM)' },
      { label: 'Dimensions', value: '86 × 86 × 25 mm (SUS304 Panel)' }
    ],
    featured: false
  },
  {
    id: 'acc-rfid-desfire',
    sku: 'ZT-RFID-DF4K',
    name: 'MIFARE DESFire EV2 4K Encrypted Smart Cards (Pack of 100)',
    category: 'RFID Cards & Tags',
    brand: 'NXP / ZKTeco',
    image: 'assets/images/prod-biometric-terminal.jpg',
    fallbackImage: 'assets/images/prod-palm-terminal.jpg',
    shortDesc: 'AES-128 encrypted 13.56MHz printable PVC smart cards immune to card cloning, engineered for banks, turnstiles, and campus IDs.',
    keySpecs: ['13.56MHz DESFire EV2 (4KB)', 'AES-128 Anti-Clone Crypto', 'CR80 Printable PVC Pack (100)'],
    toastSpecs: ['DESFire EV2', 'AES-128', '100-Pack'],
    features: [
      'Hardware AES-128 encryption prevents UID cloning common on basic 125kHz cards',
      'Glossy CR80 surface ready for Evolis/Zebra full-color staff badge printing',
      'Multi-application memory sectors support turnstiles, canteen POS, and print pull'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-RFID-DF4K' },
      { label: 'Frequency / Chip', value: '13.56MHz ISO14443A DESFire EV2' },
      { label: 'Security', value: 'AES-128 / 3DES Mutual Auth' },
      { label: 'Unit Pack', value: '100 Pre-Encoded White CR80 Cards' }
    ],
    featured: true
  },
  {
    id: 'acc-rfid-uhf',
    sku: 'ZT-RFID-UHF-TAG',
    name: 'UHF Windshield Anti-Tear Parking RFID Tags (Pack of 50)',
    category: 'RFID Cards & Tags',
    brand: 'ZKTeco',
    image: 'assets/images/prod-barrier-gate.jpg',
    fallbackImage: 'assets/images/prod-flap-turnstile.jpg',
    shortDesc: 'Tamper-evident 860–960MHz EPC Gen2 long-range passive windshield stickers delivering up to 12m read range at boom barriers.',
    keySpecs: ['860–960MHz EPC Gen2', 'Up to 12m Barrier Read Range', 'Tamper-Evident Void Seal'],
    toastSpecs: ['UHF 12m', 'Anti-Transfer', '50-Pack'],
    features: [
      'Frangible antenna trace self-destructs if peeled from vehicle glass to stop sharing',
      'Reads through tinted automotive glass for hands-free boom barrier entry',
      'UV-resistant PET overlay resists tropical heat and windshield sun exposure'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-RFID-UHF-TAG' },
      { label: 'Protocol', value: 'ISO 18000-6C / EPC Class 1 Gen2' },
      { label: 'Read Distance', value: '8 – 12 meters (With 9dBi UHF Reader)' },
      { label: 'Size / Pack', value: '95 × 22 mm Adhesive | Pack of 50' }
    ],
    featured: false
  },
  {
    id: 'acc-av-hdbaset',
    sku: 'ZT-AV-HD4K100',
    name: '4K 60Hz HDBaseT HDMI Over Cat6A KVM Extender (100m)',
    category: 'HDMI / AV Extenders',
    brand: 'Zarif ProAV',
    image: 'assets/images/prod-conference-system.jpg',
    fallbackImage: 'assets/images/prod-led-display.jpg',
    shortDesc: 'Uncompressed zero-latency 4K@60Hz 4:4:4 HDMI 2.0, USB 2.0 KVM, RS232, and bi-directional IR extender over a single Cat6A cable.',
    keySpecs: ['4K@60Hz 4:4:4 Up to 100m', 'USB KVM + RS232 + IR', 'Single-Side PoC Power'],
    toastSpecs: ['4K60 100m', 'HDBaseT', 'USB KVM'],
    features: [
      'Transmits HDMI 2.0 + bidirectional USB mouse/keyboard/touch up to 100m over Cat6A',
      'Power-over-Cable (PoC) powers the receiver directly from the transmitter unit',
      'Ideal for connecting NVR control rooms, LED processors, or conference lecterns'
    ],
    specs: [
      { label: 'Model / SKU', value: 'ZT-AV-HD4K100' },
      { label: 'Resolution', value: 'Up to 4K × 2K @ 60Hz (18 Gbps HDMI 2.0)' },
      { label: 'Transmission', value: '100m via Cat6A / 70m via Cat6' },
      { label: 'Interfaces', value: 'HDMI, USB 2.0 KVM, RS232, IR, Audio Out' }
    ],
    featured: true
  }
];
