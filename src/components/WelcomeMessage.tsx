import React from 'react';
import { useTheme } from '../ThemeContext';
import { CheckCircle2, Sparkles, ShieldAlert } from 'lucide-react';

export default function WelcomeMessage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bulletPoints = [
    "快速查询 CRM 系统操作方法",
    "获取最新功能发布及业务变更通知",
    "查阅标准业务流程与 SOP 文件",
    "学习培训课程和操作视频",
    "查询常见问题及解决方案",
    "获取系统支持与服务窗口信息"
  ];

  return (
    <>
      <style>
        {`
          @keyframes slide-up-marquee {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          .animate-slide-up-marquee {
            animation: slide-up-marquee 15s linear infinite;
          }
          .animate-slide-up-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>
      <div className={`relative overflow-hidden rounded-2xl shadow-sm mb-6 transition-colors border ${
        isDark
          ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-gray-100'
          : 'bg-gradient-to-br from-blue-600 to-indigo-700 border-transparent text-white'
      }`}>
        {/* Background decorations */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-20 -mb-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative p-6 sm:px-8 flex flex-col md:flex-row items-center gap-6 md:gap-12">
          
          {/* Left Section: Branding */}
          <div className="flex-1 flex flex-col items-start w-full justify-center">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-4">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2">
                CRM One Stop Service Portal
                <Sparkles className="w-6 h-6 text-yellow-300 hidden sm:block relative top-0.5" />
              </h1>
              <span className={`text-[15px] sm:text-[16px] font-bold tracking-wide ${isDark ? 'text-yellow-400' : 'text-yellow-300'}`}>
                One Portal, All You Need.
              </span>
            </div>
            
            <p className={`text-[14px] sm:text-[15px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-blue-50/90'}`}>
              CRM Service Portal 是面向 TES Service 全体员工的一站式服务平台，集中提供 CRM 系统操作指南、业务流程说明、SOP 文件、新功能发布、常见问题解答及培训资料，帮助您快速获取所需信息，提高日常工作效率。
            </p>
          </div>

          {/* Right Section: Dynamic Scroller */}
          <div className="w-full md:w-[480px] shrink-0">
            {/* Header label above scroller */}
            <div className="flex items-center mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-300 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
                </span>
                <span className={`text-[14px] font-bold tracking-wide ${isDark ? 'text-gray-200' : 'text-white'}`}>
                  在这里，您可以：
                </span>
              </div>
            </div>

            <div 
              className={`h-[132px] relative overflow-hidden rounded-xl border ${
                isDark ? 'bg-gray-900/60 border-gray-700' : 'bg-black/15 border-white/10'
              } backdrop-blur-sm`}
              style={{
                maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
              }}
            >
              <div className="animate-slide-up-marquee flex flex-col" style={{ animationDuration: '20s' }}>
                {/* Double the list for infinite seamless scrolling */}
                {[1, 2].map((set) => (
                  <div key={set} className="flex flex-col">
                    {bulletPoints.map((point, idx) => (
                      <div key={idx} className="h-[44px] flex items-center px-5 gap-3.5 shrink-0 cursor-default">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${isDark ? 'text-green-500' : 'text-green-300'}`} />
                        <span className={`text-[15px] font-bold tracking-wide ${isDark ? 'text-gray-200' : 'text-white'}`}>
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
