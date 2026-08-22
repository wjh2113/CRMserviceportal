import { dashboardStats, news, downloads } from '../data';
import { ArrowUpRight, FileText, BarChart3, LineChart, PieChart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { useState } from 'react';
import SectionHeader from './SectionHeader';

export function DashboardLinksWidget({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const cardClass = `${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-2xl border shadow-sm p-6`;
  
  const dashboards = [
    { title: '大客户销售漏斗分析', icon: BarChart3, color: 'text-blue-500' },
    { title: '工单处理时效看板', icon: LineChart, color: 'text-purple-500' },
    { title: '备件消耗与预测数据', icon: PieChart, color: 'text-teal-500' }
  ];

  return (
    <div className="flex flex-col mt-6">
      <SectionHeader 
        title="数据看板" 
        action={<span onClick={() => onNavigate && onNavigate('BI报表中心')}>&gt; 更多</span>}
      />
      <div className={cardClass}>
        <div className="space-y-2">
          {dashboards.map((item, idx) => (
            <div 
              key={idx} 
              className={`flex items-center p-3 rounded-lg ${isDark ? 'hover:bg-gray-700 border-transparent hover:border-gray-600' : 'hover:bg-blue-50 border-transparent hover:border-blue-100'} transition-colors cursor-pointer group border`}
              onClick={() => onNavigate && onNavigate(item.title)}
            >
              <div className="flex items-center gap-3 w-full">
                <item.icon className={`w-4 h-4 ${item.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
                <span className={`text-xs font-medium flex-1 ${isDark ? 'text-gray-300 group-hover:text-blue-400' : 'text-gray-700 group-hover:text-blue-700'}`}>
                  {item.title}
                </span>
                <ArrowUpRight className={`w-3.5 h-3.5 ${isDark ? 'text-gray-600 group-hover:text-blue-400' : 'text-gray-300 group-hover:text-blue-500'} transition-colors`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NewsWidget() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const cardClass = `${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-2xl border shadow-[0_4px_20px_rgb(0,0,0,0.03)] p-6`;
  const textSub = isDark ? 'text-gray-400' : 'text-gray-500';
  const itemBg = isDark ? 'bg-gray-900/50' : 'bg-gray-50/80';
  const titleColor = isDark ? 'text-gray-100' : 'text-gray-900';

  return (
    <div className="flex flex-col h-full">
      <SectionHeader 
        title="CRM动态" 
        action={<span className="cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'CRM动态' } }))}>&gt; 更多</span>}
      />
      
      <div className={`${cardClass} h-full flex flex-col`}>
        {/* News Items */}
        <div className="space-y-3 flex-1">
          {news.map((item, idx) => (
            <div key={idx} className={`group cursor-pointer ${itemBg} rounded-xl p-4 transition-colors hover:bg-blue-50/50`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide whitespace-nowrap ${item.tagColor}`}>
                    {item.tag}
                  </span>
                  <h4 className={`text-[15px] font-bold ${titleColor} truncate group-hover:text-blue-600 transition-colors`}>
                    {item.title}
                  </h4>
                </div>
                <span className={`text-[13px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'} whitespace-nowrap ml-3`}>
                  {item.date}
                </span>
              </div>
              <p className={`text-[13px] ${textSub} line-clamp-1`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DownloadsWidget({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [downloadPage, setDownloadPage] = useState(1);
  const itemsPerPage = 2;

  const totalPages = Math.max(1, Math.ceil(downloads.length / itemsPerPage));
  const currentDownloads = downloads.slice((downloadPage - 1) * itemsPerPage, downloadPage * itemsPerPage);

  return (
    <div className="flex flex-col h-full">
      {/* Header aligned with LearningCenter */}
      <div className="flex justify-between items-center mb-3">
        <h2 className={`text-lg font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>下载中心</h2>
      </div>

      {/* Independent Card List matching Left Side 2-row layout */}
      <div className="flex flex-col gap-3 flex-1 justify-between">
        {currentDownloads.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => onNavigate && onNavigate('DOC: ' + item.name)} 
            className={`flex items-center justify-between p-4 rounded-2xl border shadow-sm ${
              isDark 
                ? 'bg-gray-800 border-gray-700 hover:border-gray-600 hover:bg-gray-750' 
                : 'bg-white border-gray-100 hover:shadow-md hover:border-blue-100'
            } transition-all cursor-pointer group flex-1`}
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                item.type === 'pdf' ? (isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600') :
                item.type === 'xls' ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600') :
                item.type === 'app' ? (isDark ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-50 text-purple-600') :
                (isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600')
              }`}>
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className={`text-sm font-semibold truncate transition-colors ${
                  isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-700'
                }`}>
                  {item.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.desc}
                  </span>
                  <span className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>•</span>
                  <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.size}
                  </span>
                </div>
              </div>
            </div>

            <div className={`p-2 rounded-xl shrink-0 ${
              isDark ? 'text-gray-500 group-hover:text-blue-400' : 'text-gray-400 group-hover:text-blue-600'
            }`}>
              <ArrowUpRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer with Universal Pagination & Bottom Right 更多 matching LearningCenter */}
      <div className="relative flex items-center justify-center mt-4 min-h-[32px]">
        {totalPages > 1 && (
          <div className="flex items-center gap-3">
            <button
              disabled={downloadPage === 1}
              onClick={() => setDownloadPage(p => Math.max(1, p - 1))}
              className={`p-1.5 rounded-full transition-colors ${
                downloadPage === 1 ? 'opacity-40 cursor-not-allowed' : (isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200')
              } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setDownloadPage(i + 1)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    downloadPage === i + 1
                      ? 'bg-blue-500 w-4'
                      : (isDark ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400')
                  }`}
                />
              ))}
            </div>

            <button
              disabled={downloadPage === totalPages}
              onClick={() => setDownloadPage(p => Math.min(totalPages, p + 1))}
              className={`p-1.5 rounded-full transition-colors ${
                downloadPage === totalPages ? 'opacity-40 cursor-not-allowed' : (isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200')
              } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <button 
          onClick={() => onNavigate && onNavigate('DOC_LIBRARY')}
          className={`absolute right-0 text-[12px] font-medium transition-colors hover:underline ${
            isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
          }`}
        >
          &gt; 更多
        </button>
      </div>
    </div>
  );
}

export function StatsWidget({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const cardClass = `${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-2xl border shadow-sm p-5`;
  const textTitle = isDark ? 'text-gray-100' : 'text-gray-900';
  const textSub = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="flex flex-col h-full">
      <SectionHeader 
        title="运营数据看板" 
      />

      <div className={`${cardClass} flex-1 flex flex-col justify-between`}>
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          {dashboardStats.map((stat, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate ? onNavigate('BI报表中心') : window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'BI报表中心' } }))}
              className={`flex items-center justify-between p-3.5 ${
                isDark 
                  ? 'bg-gray-900/50 border-gray-700/60 hover:bg-gray-700 hover:border-gray-600' 
                  : 'bg-[#F8FAFC] border-gray-100 hover:bg-blue-50/60 hover:border-blue-100'
              } rounded-xl border transition-all cursor-pointer group`}
            >
              <span className={`text-xs font-medium ${textSub} group-hover:text-blue-600 transition-colors`}>{stat.label}</span>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${textTitle}`}>{stat.value}</span>
                {stat.trend && (
                  <span className={`text-[10px] font-bold ${isDark ? 'text-emerald-400 bg-emerald-900/30' : 'text-emerald-600 bg-emerald-50'} flex items-center px-1.5 py-0.5 rounded-md`}>
                    <ArrowUpRight className="w-3 h-3 mr-0.5" /> {stat.trend}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


