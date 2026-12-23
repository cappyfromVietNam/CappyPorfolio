export const DISCORD_URL = 'https://discord.gg/NwcQzxxPhp';
export const GITHUB_URL = 'https://github.com/cappyfromVietNam';

export interface QuickStat {
  value: string;
  label: string;
}

export const QUICK_STATS: QuickStat[] = [
  { value: '1.21+', label: 'Hỗ trợ Paper & Folia mới nhất' },
  { value: 'Java ↔ Bedrock', label: 'Tương thích mượt qua Geyser & Floodgate' },
  { value: '10+ Mod-Port', label: 'Dự án Mod-to-Plugin công khai & thương mại' },
  { value: '3D UI', label: 'Chuẩn hóa ItemDisplay & MiniMessage' },
];

export interface HeroSamplerItem {
  id: string;
  name: string;
  tag: string;
  compat: string;
  summary: string;
  priceRange: string;
  icon:
    | 'emerald'
    | 'wheat'
    | 'furniture'
    | 'fishing_rod'
    | 'backpack'
    | 'converter';
}

export const HERO_SAMPLER_ITEMS: HeroSamplerItem[] = [
  {
    id: 'nirvana',
    name: 'NirvanaPaper',
    tag: 'v1.0.0',
    compat: 'Paper 1.21+ · ItemsAdder',
    summary: 'Bản port mod Nirvana lên Paper kèm cộng đồng hỗ trợ riêng.',
    priceRange: 'Miễn phí (Free)',
    icon: 'emerald',
  },
  {
    id: 'farmers-delight',
    name: "Farmer's Delight",
    tag: 'Paper Edition',
    compat: 'Survival · Skyblock',
    summary: 'Hệ thống nông trại, sơ chế nguyên liệu và nấu ăn trọn bộ.',
    priceRange: '350.000đ',
    icon: 'wheat',
  },
  {
    id: 'refurbished-furniture',
    name: 'Refurbished Furniture',
    tag: '3D Model',
    compat: 'Paper 1.21+ · Roleplay',
    summary: 'Bộ nội thất trang trí tương tác phong cách MrCrayfish.',
    priceRange: '300.000đ',
    icon: 'furniture',
  },
  {
    id: 'stardew-fishing',
    name: 'StardewFishing',
    tag: 'Mini-game',
    compat: 'Paper 1.21+ · GUI',
    summary: 'Cơ chế câu cá mini-game mang phong cách Stardew Valley.',
    priceRange: '200.000đ',
    icon: 'fishing_rod',
  },
  {
    id: 'sophisticated-backpack',
    name: 'Sophisticated Backpacks',
    tag: 'Storage',
    compat: 'Anti-Dupe · SQLite/YAML',
    summary: 'Balo nâng cấp dung lượng, lưu trữ an toàn và mượt mà.',
    priceRange: '175.000đ',
    icon: 'backpack',
  },
  {
    id: 'converter',
    name: 'CappyConverter',
    tag: 'CLI & Web API',
    compat: 'Java ↔ Bedrock',
    summary: 'Chuyển đổi resource pack ItemsAdder, Oraxen, Nexo sang Geyser.',
    priceRange: 'Liên hệ báo giá',
    icon: 'converter',
  },
];

export interface AboutValue {
  title: string;
  description: string;
}

export const ABOUT_VALUES: AboutValue[] = [
  {
    title: 'Tính năng độc đáo giữ chân người chơi',
    description:
      'Thiết kế cơ chế gameplay có chiều sâu thay vì lặp lại các plugin mặc định, giúp server có bản sắc riêng ngay từ trải nghiệm đầu tiên.',
  },
  {
    title: 'Tối ưu hiệu năng không lag',
    description:
      'Kiến trúc code rõ ràng theo chuẩn Paper 1.21+ và Folia, kiểm soát luồng dữ liệu bất đồng bộ và hạn chế xung đột khi server đông.',
  },
  {
    title: 'Giao diện đẹp trên cả PC lẫn Mobile',
    description:
      'Mọi menu, HUD và phản hồi thị giác được tính toán để hiển thị sắc nét cho cả người chơi Java lẫn Bedrock qua Geyser.',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-plugin',
    title: 'Phát triển Plugin Custom (Paper / Folia)',
    description:
      'Thiết kế cơ chế gameplay độc quyền, minigame, hệ thống sự kiện hoặc port tính năng từ mod sang plugin không cần cài mod phía client.',
    detail: 'Tối ưu hiệu năng, bảo mật dữ liệu và sẵn sàng mở rộng cho server đông người chơi.',
    tags: ['Paper 1.21+', 'Folia', 'Mod-Port', 'Anti-Dupe'],
  },
  {
    id: 'cross-platform',
    title: 'Đồng bộ Java & Bedrock (Geyser / Floodgate)',
    description:
      'Tối ưu hóa menu, form (Cumulus), màu sắc và texture để người chơi điện thoại có trải nghiệm gần tương đương máy tính.',
    detail: 'Tương thích mượt giữa thao tác chuột/phím và cảm ứng.',
    tags: ['Geyser', 'Floodgate', 'Cumulus'],
  },
  {
    id: 'build-map',
    title: 'Build Map & Không gian Server',
    description:
      'Thiết kế spawn, lobby, khu vực sự kiện và map chức năng phù hợp với chủ đề riêng của server.',
    detail: 'Bố cục tối ưu tầm nhìn, phân khu chức năng rõ ràng.',
    tags: ['Spawn', 'Lobby', 'Event Map'],
  },
  {
    id: 'discord-bot',
    title: 'Phát triển Discord Bot',
    description:
      'Bot hỗ trợ quản lý cộng đồng, liên kết tài khoản in-game (2FA), thông báo sự kiện và hệ thống ticket bán hàng tự động.',
    detail: 'Tích hợp trực tiếp với dữ liệu server qua Database hoặc API.',
    tags: ['Ticket System', 'Discord 2FA', 'Webhook'],
  },
  {
    id: 'server-setup',
    title: 'Setup Server Trọn Gói (Skyblock / Survival)',
    description:
      'Xây dựng cấu trúc server từ A–Z: cân bằng kinh tế, cấu hình vật phẩm (ItemsAdder, MMOItems, MythicMobs), giao diện HUD/TAB và bảo mật anti-dupe.',
    detail: 'Bàn giao kèm hướng dẫn vận hành và hỗ trợ tinh chỉnh theo chủ đề riêng.',
    tags: ['ItemsAdder', 'MMOItems', 'MythicMobs', 'HUD / TAB'],
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  priceNote: string;
  tags: string[];
  highlight?: string;
  isFree?: boolean;
  ctaLabel?: string;
}

export const MOD_PORT_PROJECTS: ProjectItem[] = [
  {
    id: 'nirvana-paper',
    name: 'NirvanaPaper',
    badge: 'v1.0.0',
    description:
      'Bản port mod Nirvana lên Paper 1.21+ tích hợp ItemsAdder, kèm cộng đồng hỗ trợ riêng.',
    highlight: 'Không cần cài mod phía client, cấu hình vật phẩm & hiệu ứng đồng bộ sẵn với resource pack server.',
    priceNote: 'Miễn phí (Free)',
    isFree: true,
    ctaLabel: 'Nhận miễn phí qua Discord',
    tags: ['Paper 1.21+', 'ItemsAdder', 'Mod-Port'],
  },
  {
    id: 'farmers-delight',
    name: "Farmer's Delight",
    badge: 'Paper Edition',
    description:
      'Mở rộng hệ thống nông trại, sơ chế nguyên liệu, nấu ăn và ẩm thực cho server Survival và Skyblock.',
    priceNote: '350.000đ',
    tags: ['Survival', 'Skyblock', 'Cooking'],
  },
  {
    id: 'refurbished-furniture',
    name: 'Refurbished Furniture',
    badge: 'Paper Edition',
    description:
      'Bộ nội thất trang trí tương tác mang phong cách MrCrayfish lên server Paper, làm đẹp nhà cửa và spawn.',
    priceNote: '300.000đ',
    tags: ['Furniture', '3D Model', 'Roleplay'],
  },
  {
    id: 'stardew-fishing',
    name: 'StardewFishing',
    badge: 'Mini-game',
    description:
      'Cơ chế câu cá mini-game mang phong cách Stardew Valley, tăng tính tương tác thay vì câu cá mặc định.',
    priceNote: '200.000đ',
    tags: ['Mini-game', 'Economy Ready', 'GUI'],
  },
  {
    id: 'sophisticated-backpack',
    name: 'Sophisticated Backpacks',
    badge: 'Storage',
    description:
      'Balo nâng cấp dung lượng, hỗ trợ lưu trữ an toàn và thao tác mượt mà cho người chơi.',
    priceNote: '175.000đ',
    tags: ['Anti-Dupe', 'Upgradeable', 'SQLite / YAML'],
  },
  {
    id: 'serene-seasons',
    name: 'Serene Seasons',
    badge: 'Paper Edition',
    description:
      'Mô phỏng chu kỳ 4 mùa ảnh hưởng trực tiếp đến cây trồng, thời tiết và trải nghiệm sinh tồn trên server.',
    priceNote: '150.000đ',
    tags: ['4 Seasons', 'Survival', 'World'],
  },
  {
    id: 'when-dungeons-arise',
    name: 'WhenDungeonArise',
    badge: 'Dungeon',
    description:
      'Đưa các hầm ngục quy mô lớn, quái thử thách và phần thưởng loot giá trị lên server Paper 1.21+.',
    priceNote: '150.000đ',
    tags: ['Dungeon', 'Structures', 'PvE'],
  },
  {
    id: 'artifacts-paper',
    name: 'ArtifactsPaperEdition',
    badge: 'Paper Edition',
    description:
      'Mang hệ thống trang bị cổ vật với hiệu ứng nội tại đặc biệt lên server Paper.',
    priceNote: '100.000đ',
    tags: ['Paper 1.21+', 'Custom Items', 'Passive Buff'],
  },
  {
    id: 'just-enough-item',
    name: 'Just Enough Items (JEI)',
    badge: 'Paper Edition',
    description:
      'Hệ thống tra cứu công thức chế tạo và nguyên liệu trực quan ngay trong game không cần cài mod client.',
    priceNote: '100.000đ',
    tags: ['Recipe GUI', 'Paper 1.21+', 'Utility'],
  },
  {
    id: 'farmers-delight-contracts-feasts',
    name: "Farmer's Delight: Contracts & Feasts",
    badge: 'Addon',
    description:
      "Bổ sung hợp đồng giao món và đại tiệc ẩm thực mở rộng từ Farmer's Delight, tăng tương tác kinh tế.",
    priceNote: '99.000đ',
    tags: ['Addon', 'Contracts', 'Feasts'],
  },
  {
    id: 'tieredz',
    name: 'TieredZ',
    badge: 'Paper Edition',
    description:
      'Hệ thống phẩm chất trang bị ngẫu nhiên kèm chỉ số buff/debuff và nâng cấp vật phẩm kiểu RPG.',
    priceNote: '69.000đ',
    tags: ['RPG', 'Item Tiers', 'Reforge'],
  },
];

export const CAPPY_ECOSYSTEM_PROJECTS: ProjectItem[] = [
  {
    id: 'cappy-converter',
    name: 'CappyConverter',
    badge: 'CLI & Web API',
    description:
      'Công cụ tự động chuyển đổi resource pack Java (ItemsAdder, Oraxen, Nexo) sang định dạng Bedrock/Geyser.',
    highlight: 'Hỗ trợ giữ đồng bộ texture, model và cấu trúc resource pack cho cụm server Java & Bedrock.',
    priceNote: 'Liên hệ báo giá',
    ctaLabel: 'Liên hệ qua Discord',
    tags: ['CLI', 'Web API', 'Bedrock / Geyser'],
  },
];

export interface CoreOption {
  id: 'basic' | 'folia';
  name: string;
  description: string;
  price: number;
}

export const CORE_OPTIONS: CoreOption[] = [
  {
    id: 'basic',
    name: 'Core Cơ bản (Paper 1.21+)',
    description: 'Khung plugin chuẩn, config cơ bản, lệnh chính và thông báo MiniMessage.',
    price: 40000,
  },
  {
    id: 'folia',
    name: 'Core Tối ưu / Đa luồng (Paper + Folia)',
    description: 'Khung tối ưu hiệu năng cao, xử lý an toàn cho server đông người chơi.',
    price: 80000,
  },
];

export interface ModuleOption {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface ModuleGroup {
  id: string;
  title: string;
  items: ModuleOption[];
}

export const MODULE_GROUPS: ModuleGroup[] = [
  {
    id: 'ui',
    title: 'Nhóm Giao diện & Hiển thị',
    items: [
      {
        id: 'gui',
        name: 'GUI / Menu tương tác',
        description: 'Menu rương, phân trang, nút bấm và hỗ trợ PlaceholderAPI.',
        price: 60000,
      },
      {
        id: 'item-display-3d',
        name: '3D ItemDisplay / Hiệu ứng trực quan',
        description: 'Mô hình 3D trong thế giới, chuyển động và hiệu ứng trực quan.',
        price: 120000,
      },
      {
        id: 'bedrock-geyser',
        name: 'Hỗ trợ Bedrock / Geyser (Form & UI)',
        description: 'Form Cumulus và tối ưu hiển thị, thao tác cho người chơi Bedrock.',
        price: 90000,
      },
    ],
  },
  {
    id: 'mechanics',
    title: 'Nhóm Cơ chế & Tương tác',
    items: [
      {
        id: 'commands-cooldown',
        name: 'Hệ thống Lệnh & Cooldown / Giới hạn',
        description: 'Cooldown, giới hạn lượt dùng và kiểm tra điều kiện quyền hạn.',
        price: 40000,
      },
      {
        id: 'custom-items-skills',
        name: 'Vật phẩm / Trang bị / Kỹ năng riêng',
        description: 'Item custom, chỉ số riêng và hiệu ứng kích hoạt trong chiến đấu.',
        price: 110000,
      },
      {
        id: 'gameplay-minigame',
        name: 'Gameplay / Mini-game / Vòng chơi',
        description: 'Cơ chế chơi riêng, trạng thái trận/vòng và hệ thống phần thưởng.',
        price: 160000,
      },
      {
        id: 'economy-hooks',
        name: 'Hook Kinh tế & Plugin khác',
        description: 'Trừ/cộng tiền, kiểm tra item/level và liên kết plugin có sẵn.',
        price: 50000,
      },
    ],
  },
  {
    id: 'data-security',
    title: 'Nhóm Dữ liệu & Bảo mật',
    items: [
      {
        id: 'local-storage',
        name: 'Lưu dữ liệu Local (YAML / SQLite)',
        description: 'Lưu tiến trình và cấu hình ổn định trên từng máy chủ riêng lẻ.',
        price: 60000,
      },
      {
        id: 'mysql-sync',
        name: 'Đồng bộ Database (MySQL / MariaDB)',
        description: 'Đồng bộ dữ liệu xuyên suốt nhiều cụm hoặc nhiều máy chủ.',
        price: 120000,
      },
      {
        id: 'anti-dupe',
        name: 'Chống gian lận / Chống dupe & Check điều kiện',
        description: 'Kiểm tra giao dịch, thao tác nhạy cảm và khóa lỗi nhân bản vật phẩm.',
        price: 100000,
      },
    ],
  },
];

export interface EstimatePreset {
  id: string;
  label: string;
  subtitle: string;
  coreId: CoreOption['id'];
  moduleIds: string[];
  exclusive: boolean;
  sourceCode: boolean;
  expectedTotal: number;
}

export const ESTIMATE_PRESETS: EstimatePreset[] = [
  {
    id: 'preset-utility',
    label: 'Mẫu 1: Plugin tiện ích',
    subtitle: 'Core Cơ bản + GUI + Lệnh & Cooldown + SQLite',
    coreId: 'basic',
    moduleIds: ['gui', 'commands-cooldown', 'local-storage'],
    exclusive: false,
    sourceCode: false,
    expectedTotal: 200000,
  },
  {
    id: 'preset-flagship',
    label: 'Mẫu 2: Plugin 3D & Gameplay',
    subtitle: 'Core Tối ưu + 3D ItemDisplay + Gameplay + MySQL + Geyser',
    coreId: 'folia',
    moduleIds: ['item-display-3d', 'gameplay-minigame', 'mysql-sync', 'bedrock-geyser'],
    exclusive: false,
    sourceCode: false,
    expectedTotal: 570000,
  },
];

export interface WhyItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: WhyItem[] = [
  {
    id: 'ui-ux',
    title: 'Chuẩn hóa thẩm mỹ (UI/UX)',
    description:
      'Giao diện đồng bộ, typography rõ ràng, ưu tiên trải nghiệm 3D ItemDisplay và Adventure MiniMessage hiện đại.',
  },
  {
    id: 'stability',
    title: 'Đặt tính ổn định lên hàng đầu',
    description:
      'Thiết kế kiến trúc rõ ràng, hỗ trợ tốt Paper/Folia mới nhất và hạn chế tối đa xung đột plugin.',
  },
  {
    id: 'cross-platform',
    title: 'Đa nền tảng thực thụ (Java & Bedrock)',
    description:
      'Không bỏ rơi người chơi Bedrock — mọi tính năng đều được tính toán kỹ để hoạt động ổn định qua Geyser.',
  },
  {
    id: 'support',
    title: 'Hỗ trợ & Bảo mật rõ ràng',
    description:
      'Bảo vệ quyền lợi sản phẩm thương mại minh bạch, cập nhật và hỗ trợ kỹ thuật trực tiếp qua Discord.',
  },
];
