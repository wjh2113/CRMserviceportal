import { knowledgeCenter } from '../data';
import SectionHeader from './SectionHeader';
import { BookOpen, Settings, FileBadge, Sparkles } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function KnowledgeCenter({ isV3 = false }: { isV3?: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const columns = [
    { title: '新手入门', subtitle: '快速了解CRM并完成配置', icon: FileBadge, color: 'text-blue-600', bg: isDark ? 'bg-blue-900/40' : 'bg-blue-50', items: knowledgeCenter.sop },
    { title: '操作指南&手册', subtitle: 'WO / 工时 / Parts / Case', icon: Settings, color: 'text-indigo-600', bg: isDark ? 'bg-indigo-900/40' : 'bg-indigo-50', items: knowledgeCenter.manuals },
    { title: '新功能专区', subtitle: '了解最新发布的功能', icon: Sparkles, color: 'text-teal-600', bg: isDark ? 'bg-teal-900/40' : 'bg-teal-50', items: knowledgeCenter.features },
    { title: '场景中心', subtitle: '高频场景快捷直达', icon: BookOpen, color: 'text-purple-600', bg: isDark ? 'bg-purple-900/40' : 'bg-purple-50', items: knowledgeCenter.rules }
  ];

  const handleItemClick = (item: string) => {
    // In V3, all knowledge center items open SharePoint PDF view (matching DOC: format like 资料库)
    const targetTitle = isV3 ? (item.endsWith('.pdf') ? `DOC: ${item}` : `DOC: ${item}.pdf`) : item;
    window.dispatchEvent(new CustomEvent("navigate", { detail: { title: targetTitle } }));
  };

  return (
    <div className="flex flex-col h-full">
      <SectionHeader title="CRM知识中心" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        {columns.map((col, idx) => (
          <div key={idx} className={`${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:shadow-md'} rounded-2xl border shadow-sm p-5 transition-all flex flex-col justify-between`}>
            <div>
              <div className="flex items-center gap-3 mb-3.5">
                <div className={`p-2.5 rounded-xl ${col.bg} ${col.color}`}>
                  <col.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{col.title}</h3>
                  <p className={`text-[11px] font-medium mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{col.subtitle}</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {col.items.slice(0, 5).map((item, i) => (
                  <li key={i} onClick={() => handleItemClick(item)} className="flex items-start gap-2.5 group cursor-pointer">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 transition-colors ${isDark ? 'bg-gray-600 group-hover:bg-blue-400' : 'bg-gray-200 group-hover:bg-blue-500'}`}></span>
                    <span className={`text-xs font-medium line-clamp-1 transition-colors leading-relaxed ${isDark ? 'text-gray-300 group-hover:text-blue-400' : 'text-gray-600 group-hover:text-blue-600'}`}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex justify-end mt-3 pt-1">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'KNOW: ' + col.title } }))} 
                className={`text-[12px] font-medium transition-colors hover:underline ${
                  isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                &gt; 更多
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
