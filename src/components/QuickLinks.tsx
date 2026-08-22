import React, { useState, useEffect } from 'react';
import { favorites as initialFavorites } from '../data';
import { 
  Plus, X, Monitor, Briefcase, Database, CheckSquare, Lightbulb, HeadphonesIcon, 
  BarChart2, Globe, Server, Settings, FileText, Mail, Calendar, MessageSquare, Layers,
  ArrowUpRight, Star
} from 'lucide-react';
import { useTheme } from '../ThemeContext';
import SectionHeader from './SectionHeader';
import { getTop4ReportsForHomepage, BIReport } from '../reportsData';

const AVAILABLE_ICONS = [
  { name: 'Monitor', icon: Monitor },
  { name: 'Briefcase', icon: Briefcase },
  { name: 'Database', icon: Database },
  { name: 'CheckSquare', icon: CheckSquare },
  { name: 'Lightbulb', icon: Lightbulb },
  { name: 'Headphones', icon: HeadphonesIcon },
  { name: 'BarChart', icon: BarChart2 },
  { name: 'Globe', icon: Globe },
  { name: 'Server', icon: Server },
  { name: 'Settings', icon: Settings },
  { name: 'FileText', icon: FileText },
  { name: 'Mail', icon: Mail },
  { name: 'Calendar', icon: Calendar },
  { name: 'Message', icon: MessageSquare },
  { name: 'Layers', icon: Layers },
];

const THEME_COLORS = [
  { color: 'text-blue-500', bg: 'bg-blue-50' },
  { color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { color: 'text-purple-500', bg: 'bg-purple-50' },
  { color: 'text-amber-500', bg: 'bg-amber-50' },
  { color: 'text-pink-500', bg: 'bg-pink-50' },
  { color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { color: 'text-slate-500', bg: 'bg-slate-50' },
  { color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { color: 'text-rose-500', bg: 'bg-rose-50' },
];

export default function QuickLinks({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isBlueFull = theme === 'blue-full';
  
  const [links, setLinks] = useState(initialFavorites.map(f => ({...f, url: (f as any).url || 'https://example.com'})));
  const [showModal, setShowModal] = useState(false);
  const [reportsList, setReportsList] = useState<BIReport[]>(() => getTop4ReportsForHomepage());

  useEffect(() => {
    const handleFavoritesChanged = () => {
      setReportsList(getTop4ReportsForHomepage());
    };
    window.addEventListener('bi_favorites_changed', handleFavoritesChanged);
    return () => {
      window.removeEventListener('bi_favorites_changed', handleFavoritesChanged);
    };
  }, []);
  
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('https://');
  const [selectedIconIndex, setSelectedIconIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const handleAddLink = () => {
    if (!newName.trim() || !newUrl.trim()) return;
    
    const newLink = {
      id: Date.now(),
      title: newName,
      icon: AVAILABLE_ICONS[selectedIconIndex].icon,
      color: THEME_COLORS[selectedColorIndex].color,
      bg: THEME_COLORS[selectedColorIndex].bg,
      url: newUrl
    };
    
    setLinks([...links, newLink]);
    setShowModal(false);
    setNewName('');
    setNewUrl('https://');
  };

  const handleLinkClick = (url: string, title: string) => {
    if (url && url !== '#' && url !== 'https://example.com') {
      window.location.href = url;
    } else if (onNavigate) {
      onNavigate(title);
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      <SectionHeader title="我的常用" />
      
      <div className={`rounded-2xl p-5 md:p-6 flex-1 flex flex-col border ${
        isBlueFull 
          ? 'bg-gradient-to-br from-blue-600 to-blue-500 border-blue-400 shadow-lg text-white' 
          : isDark 
            ? 'bg-gray-800 border-gray-700 shadow-sm' 
            : 'bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] border-gray-100'
      }`}>
        
        {/* 区块一：常用系统 */}
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-3.5 rounded-full ${isBlueFull ? 'bg-white' : 'bg-blue-600'}`}></span>
              <h4 className={`text-[13px] font-bold tracking-wide ${
                isBlueFull ? 'text-blue-50' : isDark ? 'text-gray-200' : 'text-gray-800'
              }`}>
                常用系统
              </h4>
            </div>
            <span className={`text-[11px] font-medium ${
              isBlueFull ? 'text-blue-100/80' : isDark ? 'text-gray-400' : 'text-gray-400'
            }`}>
              快捷入口
            </span>
          </div>

          <div className="grid grid-cols-4 gap-y-4 gap-x-2 items-start">
            {links.map((fav) => (
              <div 
                key={fav.id} 
                className="hero-quick-link flex flex-col items-center gap-1.5 cursor-pointer group"
                onClick={() => handleLinkClick(fav.url, fav.title)}
              >
                <div className={`w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                  isBlueFull 
                    ? 'bg-white shadow-sm ' + fav.color 
                    : isDark 
                      ? fav.bg.replace('50', '900/40') + ' ' + fav.color 
                      : fav.bg + ' ' + fav.color
                }`}>
                  <fav.icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                </div>
                <span className={`text-[12px] sm:text-[13px] font-medium transition-colors line-clamp-1 text-center ${
                  isBlueFull 
                    ? 'text-blue-50 group-hover:text-white' 
                    : isDark 
                      ? 'text-gray-300 group-hover:text-blue-400' 
                      : 'text-gray-700 group-hover:text-blue-600'
                }`}>
                  {fav.title}
                </span>
              </div>
            ))}
            
            {/* 添加常用按钮 */}
            <div 
              className="flex flex-col items-center gap-1.5 cursor-pointer group"
              onClick={() => setShowModal(true)}
            >
              <div className={`w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-2xl flex items-center justify-center border border-dashed transition-colors ${
                isBlueFull 
                  ? 'border-white/50 bg-white/10 text-white group-hover:border-white group-hover:bg-white/20' 
                  : isDark 
                    ? 'border-gray-600 bg-gray-900/50 text-gray-500 group-hover:border-blue-500 group-hover:text-blue-400' 
                    : 'border-gray-300 bg-gray-50 text-gray-400 group-hover:border-blue-300 group-hover:text-blue-500'
              }`}>
                <Plus className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
              </div>
              <span className={`text-[12px] sm:text-[13px] font-medium transition-colors ${
                isBlueFull 
                  ? 'text-blue-100 group-hover:text-white' 
                  : isDark 
                    ? 'text-gray-500 group-hover:text-blue-400' 
                    : 'text-gray-500 group-hover:text-blue-600'
              }`}>
                添加常用
              </span>
            </div>
          </div>
        </div>

        {/* 分割线 */}
        <div className={`my-5 border-t ${
          isBlueFull ? 'border-white/20' : isDark ? 'border-gray-700/80' : 'border-gray-100'
        }`} />

        {/* 区块二：常用数据 / BI报表 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-3.5 rounded-full ${isBlueFull ? 'bg-teal-300' : 'bg-indigo-500'}`}></span>
              <h4 className={`text-[13px] font-bold tracking-wide ${
                isBlueFull ? 'text-blue-50' : isDark ? 'text-gray-200' : 'text-gray-800'
              }`}>
                BI报表
              </h4>
            </div>
            <button 
              onClick={() => onNavigate && onNavigate('BI报表中心')}
              className={`text-[12px] font-medium transition-colors hover:underline flex items-center ${
                isBlueFull 
                  ? 'text-blue-100 hover:text-white' 
                  : isDark 
                    ? 'text-blue-400 hover:text-blue-300' 
                    : 'text-blue-600 hover:text-blue-700'
              }`}
            >
              &gt; 更多
            </button>
          </div>

          <div className="space-y-1.5">
            {reportsList.map((item) => (
              <div 
                key={item.id} 
                className={`flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer group border ${
                  isBlueFull 
                    ? 'bg-white/10 hover:bg-white/20 border-white/15' 
                    : isDark 
                      ? 'bg-gray-900/40 hover:bg-gray-700/60 border-gray-700/60 hover:border-gray-600' 
                      : 'bg-slate-50/70 hover:bg-blue-50/60 border-slate-100 hover:border-blue-100'
                }`}
                onClick={() => onNavigate && onNavigate(item.title)}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    isBlueFull 
                      ? 'bg-white/20 text-white' 
                      : isDark 
                        ? item.bg.replace('50', '900/50') + ' ' + item.color 
                        : item.bg + ' ' + item.color
                  }`}>
                    <item.icon className="w-3.5 h-3.5" strokeWidth={2} />
                  </div>
                  <span className={`text-[12px] sm:text-[13px] font-medium truncate ${
                    isBlueFull 
                      ? 'text-blue-50 group-hover:text-white' 
                      : isDark 
                        ? 'text-gray-300 group-hover:text-blue-400' 
                        : 'text-gray-700 group-hover:text-blue-700'
                  }`}>
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isBlueFull 
                      ? 'text-blue-200 group-hover:text-white' 
                      : isDark 
                        ? 'text-gray-500 group-hover:text-blue-400' 
                        : 'text-gray-400 group-hover:text-blue-600'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 添加常用系统配置弹窗 */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className={`w-full max-w-md rounded-2xl shadow-xl overflow-hidden ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
            <div className={`flex items-center justify-between px-6 py-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>添加常用系统</h3>
              <button 
                onClick={() => setShowModal(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              {/* 系统名称 */}
              <div className="space-y-1.5">
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>系统名称</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例如: ERP系统"
                  className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors ${isDark ? 'bg-gray-900 border-gray-700 text-white focus:border-blue-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-50'}`}
                />
              </div>

              {/* 系统网址 */}
              <div className="space-y-1.5">
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>系统网址 (URL)</label>
                <input 
                  type="text" 
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://"
                  className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors ${isDark ? 'bg-gray-900 border-gray-700 text-white focus:border-blue-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-50'}`}
                />
              </div>

              {/* 图标选择 */}
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>选择图标</label>
                <div className="grid grid-cols-5 gap-2 max-h-[120px] overflow-y-auto p-1 custom-scrollbar">
                  {AVAILABLE_ICONS.map((item, idx) => (
                    <button
                      key={item.name}
                      onClick={() => setSelectedIconIndex(idx)}
                      className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                        selectedIconIndex === idx 
                          ? (isDark ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-blue-500 bg-blue-50 text-blue-600') 
                          : (isDark ? 'border-gray-700 hover:border-gray-600 text-gray-400' : 'border-gray-100 hover:border-gray-200 text-gray-500')
                      }`}
                    >
                      <item.icon className="w-5 h-5" strokeWidth={2} />
                    </button>
                  ))}
                </div>
              </div>

              {/* 颜色选择 */}
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>选择颜色主题</label>
                <div className="flex gap-2">
                  {THEME_COLORS.map((themeColor, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        selectedColorIndex === idx 
                          ? (isDark ? 'border-gray-300' : 'border-gray-900') 
                          : 'border-transparent'
                      } ${isDark ? themeColor.bg.replace('50', '900/80') : themeColor.bg}`}
                    >
                      <div className={`w-3 h-3 rounded-full ${themeColor.color.replace('text-', 'bg-')}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`px-6 py-4 border-t flex justify-end gap-3 ${isDark ? 'border-gray-700 bg-gray-800/50' : 'border-gray-100 bg-gray-50'}`}>
              <button 
                onClick={() => setShowModal(false)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-200 bg-gray-100'}`}
              >
                取消
              </button>
              <button 
                onClick={handleAddLink}
                disabled={!newName.trim() || !newUrl.trim()}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确定添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

