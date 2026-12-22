import { WarRecord, WarScale } from '../../types/history';
import { ANCIENT_WARS } from './ancientWars';
import { MEDIEVAL_EARLY_MODERN_WARS } from './medievalEarlyModernWars';
import { MODERN_WARS_19C_20C } from './modernWars19c20c';
import { CONTEMPORARY_WARS_21C } from './contemporaryWars21c';
import { EXPANDED_WORLD_CAMPAIGNS } from './expandedWorldCampaigns';
import { EXTRA_HISTORICAL_CAMPAIGNS } from './extraHistoricalCampaigns';
import { MAJOR_WORLD_WARS_WAVE2 } from './majorWorldWarsWave2';

export const ALL_WARS: WarRecord[] = [
  ...ANCIENT_WARS,
  ...MEDIEVAL_EARLY_MODERN_WARS,
  ...MODERN_WARS_19C_20C,
  ...CONTEMPORARY_WARS_21C,
  ...EXPANDED_WORLD_CAMPAIGNS,
  ...EXTRA_HISTORICAL_CAMPAIGNS,
  ...MAJOR_WORLD_WARS_WAVE2,
].sort((a, b) => a.startYear - b.startYear);

export const WAR_SCALE_META: Record<
  WarScale,
  {
    label: string;
    shortLabel: string;
    description: string;
    badgeClass: string;
    hex: string;
  }
> = {
  micro: {
    label: 'Xung đột nhỏ & Chớp nhoáng',
    shortLabel: 'Nhỏ / Chớp nhoáng',
    description:
      'Từ 38 phút (Anh–Zanzibar), 4–6 ngày (Teutoburg, Sindoor 2025, Chiến tranh Sáu Ngày) đến xung đột chiến thuật dưới vài vạn quân nhưng để lại bước ngoặt lịch sử.',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    hex: '#10b981',
  },
  regional: {
    label: 'Chiến tranh Khu vực & Quốc gia',
    shortLabel: 'Khu vực',
    description:
      'Các cuộc chiến tranh và chiến dịch công thành/hải chiến quyết định vận mệnh một khu vực địa lý hoặc vương triều (Megiddo, Bạch Đằng, Constantinople, Điện Biên Phủ, Epic Fury 2026...).',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    hex: '#f59e0b',
  },
  major: {
    label: 'Đại chiến Lục địa & Nội chiến Lớn',
    shortLabel: 'Quy mô Lớn',
    description:
      'Các cuộc chiến tổng lực huy động hàng trăm nghìn đến hàng triệu quân, kéo dài nhiều năm với thương vong hàng trăm nghìn tới hàng chục triệu người (Punic, Thái Bình Thiên Quốc, Chiến tranh Việt Nam, Nga–Ukraine...).',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
    hex: '#f97316',
  },
  world: {
    label: 'Thế chiến & Đế chế Liên lục địa',
    shortLabel: 'Thế chiến / Liên lục địa',
    description:
      'Xung đột trải rộng trên nhiều châu lục và đại dương, định hình lại toàn bộ trật tự nhân loại (Alexander, Mông Cổ, Napoleon, Thế chiến I & Thế chiến II).',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    hex: '#ef4444',
  },
};
