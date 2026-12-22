export const site = {
  // Falls back to the live custom domain; override with NEXT_PUBLIC_SITE_URL.
  // Shared by every page's canonical URL, sitemap.xml, robots.txt, and product
  // JSON-LD so there's one fact instead of several independent fallbacks. It
  // must never fall back to the *.vercel.app host: a build that lost the env
  // var would then tell search engines to index that copy instead of this one.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ttc-infotech.com.vn',
  name: 'TTC-Infotech',
  tagline: 'Your IT Partner',
  phone: '(+84) 908 161 313',
  phoneHref: 'tel:+84908161313',
  email: 'sales@ttc-infotech.com.vn',
  address: '58 Mac Dinh Chi Street, Tan Dinh Ward, Ho Chi Minh City, Viet Nam',
  mapHref: 'https://maps.google.com/?q=58%20Mac%20Dinh%20Chi%20Street%2C%20Tan%20Dinh%20Ward%2C%20Ho%20Chi%20Minh%20City%2C%20Viet%20Nam',
  facebook: 'https://www.facebook.com/profile.php?id=100054594212925',
  zalo: 'https://zalo.me/0908161313',
  whatsapp: 'https://wa.me/84908161313',
};

export const navLinks = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  {
    href: '/distribution',
    key: 'distribution',
    children: [
      { href: '/distribution', key: 'distributionAbout' },
      {
        href: '/products',
        key: 'products',
        children: [
          {
            href: '/products/brand/apc',
            key: 'productsApc',
            children: [
              { href: '/products/ups', key: 'productsUps' },
              { href: '/products/phu-kien-ups', key: 'productsAccessories' },
              { href: '/products/tu-rack', key: 'productsRack' },
            ],
          },
          {
            href: '/products/brand/eaton',
            key: 'productsEaton',
            children: [
              { href: '/products/eaton-ups', key: 'productsUps' },
              { href: '/products/eaton-phu-kien-ups', key: 'productsAccessories' },
            ],
          },
          {
            href: '/products/brand/microsoft',
            key: 'productsMicrosoft',
            children: [
              { href: '/products/windows-server', key: 'productsWindowsServer' },
              { href: '/products/windows', key: 'productsWindowsClient' },
              { href: '/products/microsoft-365', key: 'productsM365' },
              { href: '/products/office', key: 'productsOffice' },
              { href: '/products/sql-server', key: 'productsSqlServer' },
            ],
          },
        ],
      },
      { href: '/staff', key: 'staff' },
    ],
  },
  {
    href: '/system-integration',
    key: 'systemIntegration',
    children: [
      { href: '/system-integration', key: 'systemIntegrationAbout' },
      {
        href: '/system-integration/solutions',
        key: 'systemIntegrationSolutions',
        children: [
          { href: '/system-integration/solutions/smb-it-solutions', key: 'solutionSmb' },
          { href: '/system-integration/solutions/firewall-load-balancing', key: 'solutionFirewallLoadBalancing' },
          { href: '/system-integration/solutions/central-control', key: 'solutionCentralControl' },
          { href: '/system-integration/solutions/it-infrastructure-services', key: 'solutionInfrastructure' },
          { href: '/system-integration/solutions/software-supply', key: 'solutionSoftware' },
          { href: '/system-integration/solutions/virtualization', key: 'solutionVirtualization' },
        ],
      },
      { href: '/system-integration/staff', key: 'systemIntegrationStaff' },
    ],
  },
  {
    href: '/services',
    key: 'services',
    children: [
      { href: '/services', key: 'servicesAbout' },
      {
        href: '/services/list',
        key: 'servicesList',
        children: [
          { href: '/services/list/tu-van-thiet-ke', key: 'serviceConsulting' },
          { href: '/services/list/trien-khai-lap-dat', key: 'serviceInstallation' },
          { href: '/services/list/sua-chua-khac-phuc-su-co', key: 'serviceRepair' },
          { href: '/services/list/bao-tri-he-thong', key: 'serviceMaintenance' },
          { href: '/services/list/outsourcing-it', key: 'serviceOutsourcing' },
        ],
      },
      { href: '/services/extended-warranty', key: 'servicesExtendedWarranty' },
      { href: '/services/staff', key: 'servicesStaff' },
    ],
  },
  { href: '/promotions', key: 'promotions' },
  { href: '/contact', key: 'contact' },
];

// Product brands shown under Products. Each lists the catalog group keys it
// owns, so a brand page shows only its own groups instead of the full catalog.
export const productBrands = [
  { key: 'apc', name: 'APC', groups: ['ups', 'phu-kien-ups', 'tu-rack'] },
  { key: 'eaton', name: 'EATON', groups: ['eaton-ups', 'eaton-phu-kien-ups'] },
  { key: 'microsoft', name: 'Microsoft', groups: ['windows-server', 'windows', 'microsoft-365', 'office', 'sql-server'] },
];

export const stats = [
  { value: 25, suffix: '+', key: 'years' },
  { value: 60, suffix: '+', key: 'staff' },
  { value: 1000, suffix: '+', key: 'projects' },
];

export const centers = [
  { slug: 'distribution', key: 'distribution', icon: 'PackageSearch' },
  { slug: 'system-integration', key: 'systemIntegration', icon: 'Network' },
  { slug: 'services', key: 'services', icon: 'Wrench' },
];

export const companyCapabilities = [
  { key: 'networkConsulting', icon: 'Network' },
  { key: 'networkCabling', icon: 'Cable' },
  { key: 'lanWanEmail', icon: 'Wifi' },
  { key: 'maintenance', icon: 'Wrench' },
  { key: 'hardwareDistribution', icon: 'PackageCheck' },
  { key: 'rental', icon: 'MonitorSmartphone' },
  { key: 'softwareLicensing', icon: 'KeyRound' },
];

export const testimonials = [
  { key: 'trung', name: 'Nguyễn Chí Trung', role: 'IT Manager – CitySmart School', avatar: '/testimonials/nguyen-chi-trung.jpg' },
  { key: 'toan', name: 'Thomas Trịnh Toàn', role: 'CEO – T.C Vietnam Electronics Solutions', avatar: '/testimonials/thomas-trinh-toan.jpg' },
  { key: 'dung', name: 'Huỳnh Quang Dũng', role: 'IT Director – DatViet VAC Group', avatar: '/testimonials/huynh-quang-dung.png' },
  { key: 'minh', name: 'Lại Quang Minh', role: 'IT Senior Chief – Far Eastern Polytex Vietnam', avatar: '/testimonials/lai-quang-minh.jpg' },
];

export const partners = [
  { name: 'Schneider Electric', logo: '/partners/schneider-electric.svg' },
  { name: 'APC by Schneider Electric', logo: '/partners/apc.svg' },
  { name: 'Microsoft', logo: '/partners/microsoft.svg' },
  { name: 'Cisco', logo: '/partners/cisco.svg' },
  { name: 'Dell', logo: '/partners/dell.svg' },
  { name: 'HPE', logo: '/partners/hpe.svg' },
  { name: 'Fortinet', logo: '/partners/fortinet.svg' },
  { name: 'Intel', logo: '/partners/intel.svg' },
  { name: 'IBM', logo: '/partners/ibm.svg' },
  { name: 'Juniper', logo: '/partners/juniper.svg' },
  { name: 'Lenovo', logo: '/partners/lenovo.svg' },
  { name: 'Palo Alto Networks', logo: '/partners/palo-alto-networks.svg' },
  { name: 'Sophos', logo: '/partners/sophos.svg' },
  { name: 'VMware', logo: '/partners/vmware.svg' },
];

export const certifications = [
  { key: 'apcElite2020', image: '/certifications/apc-elite-2020.jpg' },
  { key: 'apcDigital2023', image: '/certifications/apc-digital-service-2023.jpg' },
  { key: 'apcElite2024', image: '/certifications/apc-elite-2024.jpg' },
  { key: 'apcService2024', image: '/certifications/apc-service-2024.jpg' },
  { key: 'apcElite2025', image: '/certifications/apc-elite-2025.jpg' },
  { key: 'apcService2026', image: '/certifications/apc-service-2026.jpg' },
  { key: 'eaton2026', image: '/certifications/eaton-2026.jpg' },
];

// The System Integration Center's own "current partner tier" proof wall —
// a distinct set from `certifications` above (which is the Distribution
// Center's full APC/Schneider historical timeline). Reuses the Eaton/APC
// images that are still currently valid rather than re-sourcing them.
export const systemIntegrationPartnerLevels = [
  { key: 'dell', image: '/certifications/dell-gold-2026.jpg' },
  { key: 'lenovo', image: '/certifications/lenovo-360-2026.jpg' },
  { key: 'paloalto', image: '/certifications/paloalto-2026.jpg' },
  { key: 'hpe', image: '/certifications/hpe-2026.jpg' },
  { key: 'eaton', image: '/certifications/eaton-2026.jpg' },
  { key: 'apcElite', image: '/certifications/apc-elite-2025.jpg' },
  { key: 'apcService', image: '/certifications/apc-service-2026.jpg' },
];

export const systemIntegrationSolutions = [
  { key: 'smb', slug: 'smb-it-solutions', icon: 'Building2' },
  { key: 'firewallLoadBalancing', slug: 'firewall-load-balancing', icon: 'ShieldCheck' },
  { key: 'centralControl', slug: 'central-control', icon: 'Server' },
  { key: 'infrastructure', slug: 'it-infrastructure-services', icon: 'Cable' },
  { key: 'software', slug: 'software-supply', icon: 'KeyRound', image: '/certifications/microsoft-silver-partner.jpg' },
  { key: 'virtualization', slug: 'virtualization', icon: 'Layers' },
];

export const distributionBrands = [
  { key: 'apc', icon: 'Zap' },
  { key: 'eaton', icon: 'BatteryCharging' },
  { key: 'microsoft', icon: 'MonitorSmartphone' },
];

export const distributionValues = [
  { key: 'genuine', icon: 'ShieldCheck' },
  { key: 'delivery', icon: 'Truck' },
  { key: 'installation', icon: 'Wrench' },
  { key: 'warranty', icon: 'Clock' },
];

// Shared by the System Integration and Services staff pages, so Giang and
// Duc's contact info lives in one place.
export const consultingStaff = [
  {
    groupKey: 'consulting',
    members: [
      { key: 'giang', name: 'Trịnh Đăng Hồng Giang', phone: '0933 004 576', email: 'Giang.tdh@ttc-infotech.com.vn' },
      { key: 'duc', name: 'Ngô Hoàng Minh Đức', phone: '0906 339 005', email: 'duc.nhm@ttc-infotech.com.vn' },
    ],
  },
];

export const distributionStaff = [
  {
    groupKey: 'sales',
    members: [
      { key: 'phuong', name: 'Vũ Chính Phương', phone: '0903 362 224', email: 'phuong.vc@ttc-infotech.com.vn', phase: '1' },
      { key: 'xuan', name: 'Nguyễn Xuân', phone: '0905 106 846', email: 'xuan.nguyen@ttc-infotech.com.vn', phase: '1' },
      { key: 'danh', name: 'Võ Thành Danh', phone: '0934 035 316', email: 'danh.vt@ttc-infotech.com.vn', phase: '1' },
      { key: 'tuananh', name: 'Đặng Tuấn Anh', phone: '0903 127 025', email: 'anh.dt@ttc-infotech.com.vn', phase: '3' },
    ],
  },
];

export const servicesCriteria = [
  { key: 'fastReliable', icon: 'Zap' },
  { key: 'support247', icon: 'Clock' },
  { key: 'certifiedEngineers', icon: 'ShieldCheck' },
  { key: 'loanerDevices', icon: 'PackageCheck' },
];

// The 8 capabilities the Service Center offers. Only the ones with a `slug`
// have a dedicated detail page under /services/list/<slug>; the rest render
// as plain (non-clickable) cards on /services/list, matching the old site
// (which never gave them their own page either).
export const serviceCapabilities = [
  { key: 'maintenance', icon: 'Wrench', slug: 'bao-tri-he-thong' },
  { key: 'repair', icon: 'ServerCrash', slug: 'sua-chua-khac-phuc-su-co' },
  { key: 'upsRepair', icon: 'Zap' },
  { key: 'installation', icon: 'Network', slug: 'trien-khai-lap-dat' },
  { key: 'extendedWarranty', icon: 'ShieldCheck', href: '/services/extended-warranty' },
  { key: 'relocation', icon: 'Truck' },
  { key: 'consulting', icon: 'PenTool', slug: 'tu-van-thiet-ke' },
  { key: 'outsourcing', icon: 'Users2', slug: 'outsourcing-it' },
];

// The subset of serviceCapabilities that share the ServiceOfferingDetailContent
// template, rendered by the /services/list/[slug] dynamic route.
export const serviceOfferings = serviceCapabilities.filter((item) => item.slug);

export const serviceClients = [
  { name: 'AIA', image: '/clients/AIA.jpg' },
  { name: 'CSC', image: '/clients/CSC.jpg' },
  { name: 'Dai-ichi Life', image: '/clients/Dai-ichi-life.jpg' },
  { name: 'Dunlopillo', image: '/clients/dunlopillo.jpg' },
  { name: 'FedEx', image: '/clients/fedex.jpg' },
  { name: 'Fox', image: '/clients/Fox.jpg' },
  { name: 'Hennessy', image: '/clients/Hennessy.jpg' },
  { name: 'HUTECH', image: '/clients/hutech.jpg' },
  { name: 'Mekong', image: '/clients/mekong.jpg' },
  { name: 'Panalpina', image: '/clients/panalpina.jpg' },
  { name: 'Parker Seal Việt Nam', image: '/clients/Parker.jpg' },
  { name: 'Pico', image: '/clients/Pico.jpg' },
  { name: 'Saint-Gobain', image: '/clients/saint-gobain.jpg' },
  { name: 'Samsung', image: '/clients/samsung-1.jpg' },
  { name: 'Tiger Beer', image: '/clients/Tiger-Beer.jpg' },
  { name: 'Vietnam Brewery', image: '/clients/Vietnam-Brewery.jpg' },
  { name: 'Vĩnh Tường', image: '/clients/vinhtuong.jpg' },
  { name: 'Gem Center', image: '/clients/Gem-center.jpg' },
  { name: 'Novartis', image: '/clients/novartis.jpg' },
  { name: 'Estée Lauder', image: '/clients/estee-lauder.jpg' },
  { name: 'DIHK', image: '/clients/dihk.jpg' },
  { name: 'Goldbell', image: '/clients/goldbell.jpg' },
  { name: 'Arysta LifeScience Việt Nam (UPL)', image: '/clients/upl-arysta.jpg' },
];

// The System Integration Center's own "featured clients" wall on the old
// site — a distinct logo set from serviceClients above, even where a company
// name overlaps (e.g. Parker, FedEx), so kept as its own list rather than
// merged.
export const systemIntegrationClients = [
  { name: 'Terumo', image: '/system-integration-clients/terumo.jpg' },
  { name: 'Vinasoy', image: '/system-integration-clients/vinasoy.png' },
  { name: 'Yuen Foong Yu', image: '/system-integration-clients/yuen-foong-yu.png' },
  { name: 'Long Thanh Golf', image: '/system-integration-clients/long-thanh-golf.png' },
  { name: 'Parker', image: '/system-integration-clients/parker.png' },
  { name: 'Far Eastern Apparel Vietnam', image: '/system-integration-clients/far-eastern-apparel.jpg' },
  { name: 'Gemadept', image: '/system-integration-clients/gemadept.jpg' },
  { name: 'Gem Center', image: '/system-integration-clients/gem-center.jpg' },
  { name: 'The Palace', image: '/system-integration-clients/the-palace.jpg' },
  { name: 'Estée Lauder', image: '/system-integration-clients/estee-lauder.png' },
  { name: 'Chailease', image: '/system-integration-clients/chailease.jpg' },
  { name: 'Generali Vietnam', image: '/system-integration-clients/generali.jpg' },
  { name: 'Mekong Energy', image: '/system-integration-clients/mekong-energy.jpg' },
  { name: 'Fubon Bank', image: '/system-integration-clients/fubon-bank.png' },
  { name: 'FedEx', image: '/system-integration-clients/fedex.png' },
  { name: 'DHL', image: '/system-integration-clients/dhl.jpg' },
  { name: 'Saint-Gobain', image: '/system-integration-clients/saint-gobain.png' },
  { name: 'Panalpina', image: '/system-integration-clients/panalpina.jpg' },
  { name: 'Mindshare', image: '/system-integration-clients/mindshare.jpg' },
  { name: 'Arysta LifeScience Việt Nam (UPL)', image: '/system-integration-clients/upl-arysta.jpg' },
  { name: 'Goldbell', image: '/system-integration-clients/goldbell.jpg' },
  { name: 'LEGO', image: '/system-integration-clients/lego.jpg' },
];

// Technology vendors the System Integration Center is a certified/training
// partner of (named as text only on the old site). Reuses the same `partners`
// logos above rather than a second copy, so the two pages can't drift into
// showing different logos for the same brand.
const SYSTEM_INTEGRATION_PARTNER_NAMES = ['IBM', 'HPE', 'Dell', 'Cisco', 'Juniper', 'Sophos', 'Intel', 'Microsoft'];
export const systemIntegrationPartnerBrands = SYSTEM_INTEGRATION_PARTNER_NAMES.map((name) =>
  partners.find((p) => p.name === name)
);
