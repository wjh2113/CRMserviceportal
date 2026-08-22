import { 
  BarChart3, LineChart, PieChart, Users, Lightbulb, FileText, 
  Clock, TrendingUp, AlertCircle, Monitor, LucideIcon 
} from 'lucide-react';

export interface BIReport {
  id: string;
  title: string;
  desc: string;
  category: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  tag?: string;
  views: number;
}

export const ALL_BI_REPORTS: BIReport[] = [
  {
    id: 'rep-1',
    title: '大客户销售漏斗分析',
    desc: '包含商机各阶段转化率、赢单周期、流失原因分析等关键指标',
    category: '销售与商机',
    icon: BarChart3,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    tag: '高频',
    views: 2450
  },
  {
    id: 'rep-2',
    title: '工单处理时效看板',
    desc: '实时监控服务工单响应时长、平均处理周期与关闭达标率',
    category: '服务与工单',
    icon: LineChart,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    tag: '核心',
    views: 1980
  },
  {
    id: 'rep-3',
    title: '备件消耗与预测数据',
    desc: '基于历史消耗速率与周转率的备件库存预警及下月采购预测',
    category: '供应链与备件',
    icon: PieChart,
    color: 'text-teal-500',
    bg: 'bg-teal-50',
    tag: '智能预测',
    views: 1420
  },
  {
    id: 'rep-4',
    title: '区域团队业绩排名',
    desc: '各大区及个人销售目标达成进度、同期同比与回款排行榜',
    category: '销售与商机',
    icon: Users,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    views: 1250
  },
  {
    id: 'rep-5',
    title: '客户满意度 (CSAT) 分析',
    desc: '服务回访满意度各触点评价分布、NPS 净推荐值与改进建议',
    category: '服务与工单',
    icon: Lightbulb,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    views: 980
  },
  {
    id: 'rep-6',
    title: '产品售后故障与退换率统计',
    desc: '按产品型号划分的售后异常故障原因归类与退换修数据监控',
    category: '质量与售后',
    icon: FileText,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    views: 840
  },
  {
    id: 'rep-7',
    title: '工程师工时与人效看板',
    desc: '现场服务工时利用率、人均单量分布与加班/差旅效能评估',
    category: '经营与效能',
    icon: Clock,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    views: 760
  },
  {
    id: 'rep-8',
    title: '应收账款与回款跟踪',
    desc: '合同应收账款账龄分布、逾期坏账预警及各月回款目标进度',
    category: '经营与效能',
    icon: TrendingUp,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    views: 690
  },
  {
    id: 'rep-9',
    title: '合同履约与到期预警',
    desc: '维保服务合同到期前 60 天续约提醒、履约风险提示与未开票金额',
    category: '经营与效能',
    icon: AlertCircle,
    color: 'text-cyan-500',
    bg: 'bg-cyan-50',
    views: 580
  },
  {
    id: 'rep-10',
    title: '设备装机与保修覆盖率',
    desc: '存量设备区域装机密度、在保/过保状态统计与延保渗透率',
    category: '供应链与备件',
    icon: Monitor,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    views: 520
  }
];

export interface FavoriteRecord {
  id: string;
  favoritedAt: number;
}

const STORAGE_KEY = 'bi_favorite_reports_list_v2';

// 默认收藏前4个报表，自带收藏时间戳（按默认倒序模拟）
const DEFAULT_FAVORITES: FavoriteRecord[] = [
  { id: 'rep-1', favoritedAt: Date.now() - 1000 },
  { id: 'rep-2', favoritedAt: Date.now() - 2000 },
  { id: 'rep-3', favoritedAt: Date.now() - 3000 },
  { id: 'rep-4', favoritedAt: Date.now() - 4000 }
];

export function getFavoritesFromStorage(): FavoriteRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_FAVORITES));
      return DEFAULT_FAVORITES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_FAVORITES;
  } catch (e) {
    return DEFAULT_FAVORITES;
  }
}

export function saveFavoritesToStorage(favorites: FavoriteRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new CustomEvent('bi_favorites_changed', { detail: { favorites } }));
  } catch (e) {
    console.error('Failed to save bi favorites', e);
  }
}

export function toggleReportFavorite(reportId: string): boolean {
  const current = getFavoritesFromStorage();
  const index = current.findIndex(item => item.id === reportId);
  let updated: FavoriteRecord[];
  let isNowFavorited = false;

  if (index >= 0) {
    // 取消收藏
    updated = current.filter(item => item.id !== reportId);
    isNowFavorited = false;
  } else {
    // 新增收藏（收藏时间为当前时间）
    updated = [{ id: reportId, favoritedAt: Date.now() }, ...current];
    isNowFavorited = true;
  }

  saveFavoritesToStorage(updated);
  return isNowFavorited;
}

export function isReportFavorited(reportId: string, favorites?: FavoriteRecord[]): boolean {
  const list = favorites || getFavoritesFromStorage();
  return list.some(item => item.id === reportId);
}

// 获取首页展示的 4 个报表（按收藏时间从新到旧，不足4个时用默认项自动补齐至4行）
export function getTop4ReportsForHomepage(favorites?: FavoriteRecord[]): BIReport[] {
  const favList = favorites || getFavoritesFromStorage();
  // 按照 favoritedAt 倒序排列（最新收藏的排在最前）
  const sortedFavs = [...favList].sort((a, b) => b.favoritedAt - a.favoritedAt);

  const result: BIReport[] = [];
  const addedIds = new Set<string>();

  // 先放入已收藏的报表（最多4个）
  for (const fav of sortedFavs) {
    const report = ALL_BI_REPORTS.find(r => r.id === fav.id);
    if (report && !addedIds.has(report.id)) {
      result.push(report);
      addedIds.add(report.id);
      if (result.length === 4) break;
    }
  }

  // 如果收藏不足 4 个，从全部报表中补齐到 4 个
  if (result.length < 4) {
    for (const report of ALL_BI_REPORTS) {
      if (!addedIds.has(report.id)) {
        result.push(report);
        addedIds.add(report.id);
        if (result.length === 4) break;
      }
    }
  }

  return result.slice(0, 4);
}
