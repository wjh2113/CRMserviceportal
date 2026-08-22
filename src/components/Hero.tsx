import { Search, BookOpen, MonitorPlay, FileText, AlertCircle, Wrench, PlusCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';

export default function Hero() {
  const [kbCount, setKbCount] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    let animationFrameId: number;
    let timeoutId: NodeJS.Timeout;
    let currentTarget = 1286;

    const runAnimation = () => {
      const duration = 2000;
      let startTime: number | null = null;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setKbCount(Math.floor(easeProgress * currentTarget));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          timeoutId = setTimeout(() => {
            currentTarget += Math.floor(Math.random() * 4) + 1;
            runAnimation();
          }, 4000);
        }
      };

      animationFrameId = requestAnimationFrame(animate);
    };

    runAnimation();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, []);
  
  const quickLinks = [
    { name: '查SOP', icon: BookOpen },
    { name: '操作指导', icon: MonitorPlay },
    { name: '业务规则', icon: FileText },
    { name: '系统问题', icon: AlertCircle },
    { name: '找工具', icon: Wrench },
    { name: '新功能', icon: PlusCircle },
  ];

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    const query = searchQuery.trim() || '为什么无法关闭WO？';
    window.dispatchEvent(new CustomEvent('open-chatbot', { detail: { message: query } }));
    setSearchQuery('');
  };

  const isBlue = theme === 'blue' || theme === 'blue-full';
  const isDark = theme === 'dark';

  const cardClass = isBlue
    ? "w-full h-full rounded-2xl p-8 flex flex-col items-center justify-center bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg border border-blue-600"
    : `w-full h-full rounded-2xl p-8 flex flex-col items-center justify-center border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] border-gray-100'}`;

  const titleClass = isBlue 
    ? "text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight text-center" 
    : `text-2xl md:text-3xl font-bold mb-3 tracking-tight text-center ${isDark ? 'text-gray-100' : 'text-[#1E293B]'}`;

  const subtitleClass = isBlue
    ? "flex items-center gap-1.5 text-sm text-blue-100 font-medium justify-center"
    : `flex items-center gap-1.5 text-sm font-medium justify-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`;

  const countClass = isBlue ? "text-white font-bold font-mono tabular-nums" : "text-blue-600 font-bold font-mono tabular-nums";

  const searchBgClass = isDark ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500" : "bg-white border-gray-100 text-gray-800 placeholder-gray-400";

  return (
    <div className={cardClass}>
      <div className="flex flex-col items-center mb-8 w-full">
        <h2 className={titleClass}>
          Hi，我是 e-TELer，今天有什么可以帮你？
        </h2>
        <div className={subtitleClass}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0"></span>
          AI 在线 · 已接入知识库 <span className={countClass}>{kbCount.toLocaleString()}</span> 篇
        </div>
      </div>

      <div className="w-full max-w-[800px] relative mb-8 group mx-auto">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-blue-500" strokeWidth={2.5} />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch();
          }}
          className={`block w-full pl-16 pr-32 py-5 text-base rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] border focus:ring-4 focus:ring-blue-50 focus:border-blue-400 outline-none transition-all ${searchBgClass}`}
          placeholder="输入你的问题，例如：为什么无法关闭WO？"
        />
        <button 
          onClick={handleSearch}
          className="hero-quick-link absolute inset-y-2 right-2 px-10 bg-blue-600 hover:bg-blue-700 text-white text-base font-medium rounded-full transition-colors shadow-sm"
        >
          提问
        </button>
      </div>

      {isBlue && (
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-2">
          {quickLinks.map(link => (
            <button 
              key={link.name} 
              onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot', { detail: { message: link.name } }))}
              className="hero-quick-link flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 rounded-full text-sm font-medium text-white hover:bg-white/20 transition-all shadow-sm"
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </button>
          ))}
        </div>
      )}
      
      {!isBlue && (
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {quickLinks.map(link => (
            <button 
              key={link.name} 
              onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot', { detail: { message: link.name } }))}
              className={`hero-quick-link flex items-center gap-2 px-5 py-2.5 border rounded-full text-sm font-medium transition-all ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 text-gray-300 hover:text-blue-400 hover:border-blue-500' 
                  : 'bg-white border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
