import { learningCourses } from '../data';
import { Play, FileText, Download, Clock, GraduationCap, ChevronRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../ThemeContext';

export default function LearningCenter() {
  const [activeTab, setActiveTab] = useState('视频库');
  const [page, setPage] = useState(1);
  const itemsPerPage = 4;
  
  const tabs = ['视频库', '资料库', '培训计划'];
  const filteredCourses = learningCourses.filter(c => c.category === activeTab);
  
  const totalItems = filteredCourses.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  
  const displayCourses = filteredCourses.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

  const handleMoreClick = () => {
    if (activeTab === '资料库') {
      window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'DOC_LIBRARY' } }));
    } else if (activeTab === '培训计划') {
      window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'PLAN_CENTER' } }));
    } else {
      window.dispatchEvent(new CustomEvent('navigate', { detail: { title: `培训中心 - ${activeTab}` } }));
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className={`text-lg font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>培训中心</h2>
        </div>
        
        <div className={`flex p-1 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-100/80'}`}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-3.5 py-1 text-xs font-bold rounded-md transition-all ${
                activeTab === tab 
                  ? (isDark ? 'bg-gray-700 text-blue-400 shadow-sm' : 'bg-white text-blue-600 shadow-sm') 
                  : (isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800')
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      {/* 2x2 Grid Layout for All Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        {displayCourses.length > 0 ? (
          displayCourses.map((course: any) => {
            if (activeTab === '视频库') {
              return (
                <div 
                  key={course.id} 
                  onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: { title: course.title } }))} 
                  className={`${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:shadow-md'} rounded-2xl border shadow-sm p-3 flex items-center gap-3.5 group cursor-pointer transition-all min-h-[92px]`}
                >
                  {/* Thumbnail Area */}
                  <div className="relative w-[124px] h-[68px] rounded-xl overflow-hidden shrink-0">
                    <img 
                      src={course.image} 
                      alt={course.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center transition-colors group-hover:bg-black/15">
                      <Play className="w-7 h-7 text-white drop-shadow-md ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="flex flex-col min-w-0 flex-1">
                    <h3 className={`font-bold text-[14px] leading-snug line-clamp-1 mb-1 transition-colors ${
                      isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'
                    }`}>
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-[12px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        {course.duration}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {course.views} 播放
                      </span>
                    </div>
                  </div>
                </div>
              );
            } else if (activeTab === '资料库') {
              return (
                <div 
                  key={course.id} 
                  onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'DOC: ' + course.title } }))} 
                  className={`${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:shadow-md'} rounded-2xl border shadow-sm p-3 flex items-center justify-between gap-3 group cursor-pointer transition-all min-h-[92px]`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className={`w-[52px] h-[52px] rounded-xl flex items-center justify-center shrink-0 ${
                      course.type === 'pdf' ? (isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600') :
                      course.type === 'xls' ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600') :
                      course.type === 'ppt' ? (isDark ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-50 text-orange-600') :
                      (isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600')
                    }`}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-bold text-[14px] leading-snug line-clamp-1 mb-1 transition-colors ${
                        isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-600'
                      }`}>
                        {course.title}
                      </h3>
                      <div className={`flex items-center gap-2 text-[12px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        <span>{course.duration}</span>
                        <span>•</span>
                        <span>{course.views} 下载</span>
                      </div>
                    </div>
                  </div>
                  <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                    isDark ? 'bg-gray-700/60 text-gray-400 group-hover:bg-blue-600 group-hover:text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-blue-600 group-hover:text-white'
                  }`}>
                    <Download className="w-4 h-4" />
                  </div>
                </div>
              );
            } else {
              return (
                <div 
                  key={course.id} 
                  onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'PLAN: ' + course.title } }))} 
                  className={`${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:shadow-md'} rounded-2xl border shadow-sm p-3 flex flex-col justify-between group cursor-pointer transition-all min-h-[92px]`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-indigo-900/30 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <h3 className={`font-bold text-[14px] truncate ${
                        isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-600'
                      }`}>
                        {course.title}
                      </h3>
                    </div>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                      course.status === '已完成' ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700') : 
                      course.status === '进行中' ? (isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-700') : 
                      (isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-600')
                    }`}>
                      {course.status}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-[11px] font-medium flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Clock className="w-3 h-3" /> {course.duration}
                      </span>
                      <span className={`text-[11px] font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {course.progress}%
                      </span>
                    </div>
                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                      <div 
                        className={`h-full rounded-full transition-all duration-700 ${course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} 
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            }
          })
        ) : (
          <div className={`col-span-full py-8 text-center rounded-2xl border border-dashed text-sm font-medium ${
            isDark ? 'bg-gray-800/50 border-gray-700 text-gray-500' : 'text-gray-400 bg-gray-50/50 border-gray-200'
          }`}>
            暂无内容
          </div>
        )}
      </div>
      
      {/* Footer with Universal Pagination & Bottom Right 更多 */}
      <div className="relative flex items-center justify-center mt-4 min-h-[32px]">
        {totalPages > 1 && (
          <div className="flex items-center gap-4">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className={`p-1.5 rounded-full transition-colors ${
                page === 1 ? 'opacity-40 cursor-not-allowed' : (isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200')
              } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    page === i + 1
                      ? 'bg-blue-500 w-4'
                      : (isDark ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400')
                  }`}
                />
              ))}
            </div>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className={`p-1.5 rounded-full transition-colors ${
                page === totalPages ? 'opacity-40 cursor-not-allowed' : (isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200')
              } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <button 
          onClick={handleMoreClick}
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
