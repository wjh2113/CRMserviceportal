import { faqs } from '../data';
import SectionHeader from './SectionHeader';
import { Flame, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../ThemeContext';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(5);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const getRankStyle = (rank: number) => {
    if (rank === 1) return isDark ? 'bg-red-900/40 text-red-400' : 'bg-red-100 text-red-600';
    if (rank === 2) return isDark ? 'bg-orange-900/40 text-orange-400' : 'bg-orange-100 text-orange-600';
    if (rank === 3) return isDark ? 'bg-yellow-900/40 text-yellow-500' : 'bg-amber-100 text-amber-600';
    return isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500';
  };

  return (
    <div className="flex flex-col h-full">
      <SectionHeader 
        title={
          <div className="flex items-center gap-3">
            <span>大家都在问</span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${isDark ? 'bg-orange-900/40 text-orange-400' : 'bg-orange-100 text-orange-600'}`}>本周高频</span>
          </div>
        } 
        action={<span className="cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { title: '常见问题大全' } }))}>&gt; 更多</span>}
      />
      <div className={`rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'} overflow-hidden`}>
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className={`border-b ${isDark ? 'border-gray-700/50' : 'border-gray-50'} last:border-0`}>
              <button
                className={`w-full px-5 py-4 flex items-center justify-between transition-colors text-left ${isDark ? 'hover:bg-gray-700/30' : 'hover:bg-gray-50'}`}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${getRankStyle(faq.id)}`}>
                    {faq.id}
                  </div>
                  <span className={`text-sm font-medium ${isOpen ? 'text-blue-600 font-bold' : isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex items-center gap-1 text-[11px] font-medium ${isDark ? 'text-orange-400' : 'text-red-500'}`}>
                    <Flame className="w-3.5 h-3.5" />
                    <span>{faq.views}人问过</span>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                ) : (
                  <ChevronDown className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                )}
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className={`px-[3.25rem] pb-5 pt-0 text-[13px] leading-relaxed font-normal ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {faq.answer.split('查看SOP ->').map((part, index, array) => (
                    <span key={index}>
                      {part}
                      {index === array.length - 1 && faq.answer.includes('查看SOP ->') && (
                        <span 
                          className="font-medium text-blue-600 hover:text-blue-700 cursor-pointer inline-flex items-center"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'SOP: ' + faq.question } }));
                          }}
                        >
                          查看SOP &rarr;
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
