import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, FileText, ChevronRight, Play, 
  Download, Calendar, Users, Clock, Lightbulb,
  Share2, Printer, MoreHorizontal, GraduationCap, CheckCircle2, Lock, Award,
  BarChart3, LineChart, PieChart, List, Eye, Search, Flame, ChevronDown, ChevronUp, ChevronLeft, X, Star, Sparkles, Check
} from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { ALL_BI_REPORTS, getFavoritesFromStorage, toggleReportFavorite, isReportFavorited, BIReport, FavoriteRecord } from '../reportsData';

const PlanMockup = ({ title, isDark }: { title: string, isDark: boolean }) => {
  const planTitle = title.replace('PLAN: ', '');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* 1. Banner Header */}
      <div className={`p-8 rounded-2xl border ${isDark ? 'bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-gray-800 border-indigo-500/30' : 'bg-gradient-to-br from-indigo-50 via-purple-50/40 to-white border-indigo-100 shadow-sm'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{planTitle}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">系统级官方认证计划</span>
              </div>
              <p className={`text-xs mt-1.5 font-medium ${isDark ? 'text-indigo-300' : 'text-indigo-600/80'}`}>
                计划编号：TRN-{planTitle.includes('新员工') ? '2023-Q4-01' : '2023-Q4-02'} | 考核要求：随堂测试 80 分合格 | 证书有效期：1年
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${isDark ? 'border-gray-700 hover:bg-gray-800 text-gray-300' : 'border-gray-200 hover:bg-gray-50 text-gray-700'}`}>
              <Download className="w-4 h-4" /> 课件讲义下载
            </button>
          </div>
        </div>
      </div>

      {/* 2. 培训目的 & 培训对象与讲师 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 🎯 培训目的 */}
        <div className={`p-6 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2.5 mb-4">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Lightbulb className="w-5 h-5" />
            </div>
            <h3 className={`text-base font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>🎯 培训目的与收益</h3>
          </div>
          <ul className="space-y-3 text-xs leading-relaxed">
            {[
              '理解 CRM 系统的整体架构、核心主数据管理及权限分配规则。',
              '掌握服务工单 (WO) 从发起、转派、响应到闭环的标准 SOP 操作。',
              '学会利用 BI 报表与看板完成商机跟进、销售漏斗与客户转化率分析。',
              '通过随堂考评与能力测试，获取官方认可的 CRM 系统技能等级认证。'
            ].map((item, idx) => (
              <li key={idx} className={`flex items-start gap-2.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 👥 培训对象与讲师 */}
        <div className={`p-6 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="flex items-center gap-2.5 mb-4">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
              <Users className="w-5 h-5" />
            </div>
            <h3 className={`text-base font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>👥 培训对象与讲师</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-gray-900/40 border-gray-700/80' : 'bg-gray-50/80 border-gray-100'}`}>
              <span className={`font-bold block mb-1 ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>培训对象 (Target Audience)</span>
              <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                2023-2024届新入职员工、全量 CRM 系统操作人员、区域销售代表及客服专员
              </p>
            </div>
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-gray-900/40 border-gray-700/80' : 'bg-gray-50/80 border-gray-100'}`}>
              <span className={`font-bold block mb-1 ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>讲师团队 (Instructors)</span>
              <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                王讲师（资深产品专家 / CRM系统架构师）、李分析师（BI数据团队负责人）
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 培训场次安排 */}
      <div className={`p-6 sm:p-8 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-base font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>📅 培训场次安排 (Sessions)</h3>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>支持线上直播与现场培训，请根据时间选择合适场次报名参加</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">共 3 场次</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              num: '场次一 (线上专场)',
              time: '2023-11-10 14:00 - 16:00',
              location: '腾讯会议 / 线上会议室 A',
              seats: '名额：200 人 (已满员)',
              status: '已结束',
              badgeClass: isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
            },
            {
              num: '场次二 (北京总部)',
              time: '2023-11-12 14:00 - 16:00',
              location: '北京总部 3 楼 301 培训室',
              seats: '名额：剩余 12/50 位',
              status: '报名中',
              badgeClass: isDark ? 'bg-emerald-900/40 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
            },
            {
              num: '场次三 (上海分公司)',
              time: '2023-11-15 14:00 - 16:00',
              location: '上海分公司 202 会议室',
              seats: '名额：剩余 35/50 位',
              status: '预告中',
              badgeClass: isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-100 text-blue-700'
            }
          ].map((s, idx) => (
            <div key={idx} className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${isDark ? 'bg-gray-900/40 border-gray-700' : 'bg-gray-50/70 border-gray-100'}`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{s.num}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${s.badgeClass}`}>{s.status}</span>
                </div>
                <div className={`text-xs space-y-1.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  <p className="flex items-center gap-1.5 font-medium"><Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" /> {s.time}</p>
                  <p className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-purple-500 shrink-0" /> {s.location}</p>
                </div>
              </div>
              <div className={`pt-2 border-t flex items-center justify-between text-[11px] ${isDark ? 'border-gray-800 text-gray-500' : 'border-gray-200/60 text-gray-400'}`}>
                <span>{s.seats}</span>
                {s.status === '报名中' && (
                  <button className="text-blue-600 dark:text-blue-400 font-bold hover:underline">立即预约</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 🚀 课程路径与学习单元 (Course Path) */}
      <div className={`p-6 sm:p-8 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <h3 className={`text-base font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <span>🚀</span>
          <span>课程路径与学习单元 (Course Path)</span>
        </h3>
        
        <div className="relative pl-1 space-y-6">
          {[
            { title: 'CRM系统基础架构与核心概念', duration: '预计 45分钟' },
            { title: '客户数据与主数据维护规范', duration: '预计 60分钟' },
            { title: '商机跟进与销售漏斗分析', duration: '预计 120分钟' },
            { title: '服务工单 (WO) 闭环管理', duration: '预计 90分钟' },
            { title: '高阶报表与仪表盘搭建', duration: '预计 45分钟' },
          ].map((item, idx, array) => {
            const isLast = idx === array.length - 1;
            return (
              <div key={idx} className="relative flex items-start gap-4 sm:gap-5">
                {/* Vertical line connecting icons */}
                {!isLast && (
                  <div className={`absolute left-[19px] top-10 bottom-0 w-[2px] ${isDark ? 'bg-indigo-900/60' : 'bg-indigo-100'}`} />
                )}

                {/* Unified Icon Circle */}
                <div className="shrink-0 relative z-10">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                    isDark ? 'bg-gray-800 border-indigo-400 text-indigo-400' : 'bg-white border-indigo-500 text-indigo-600'
                  }`}>
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex-1 min-w-0 py-1">
                  <h4 className={`text-[15px] font-bold leading-snug ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                    {item.title}
                  </h4>
                  <div className="text-xs font-medium text-gray-400 flex items-center gap-1.5 mt-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{item.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. 培训课件与参考资料下载 */}
      <div id="courseware-download" className={`p-6 sm:p-8 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-base font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>📁 培训课件与参考资料下载</h3>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>配套全套 PDF 讲义、PPT 演示文稿及 SOP 表格，支持在线查看与下载</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">共 4 个讲义文件</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: `${planTitle} - 官方培训讲义与操作指南.pdf`, size: '2.4 MB', type: 'PDF', color: 'bg-orange-500', desc: '包含完整知识框架与高频问题排障SOP' },
            { name: `${planTitle} - 标准流程全景演示文稿.ppt`, size: '4.8 MB', type: 'PPT', color: 'bg-red-500', desc: '120分钟培训现场高清PPT大纲' },
            { name: `${planTitle} - 快捷键与故障排查速查表.xlsx`, size: '1.2 MB', type: 'XLS', color: 'bg-emerald-500', desc: '常用指令、常用快捷操作速查Excel表' },
            { name: `${planTitle} - BI看板配置与数据分析讲义.pdf`, size: '3.5 MB', type: 'PDF', color: 'bg-blue-500', desc: '数据看板配置、指标口径精讲手册' },
          ].map((file, i) => (
            <div key={i} className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${isDark ? 'bg-gray-900/40 border-gray-700' : 'bg-gray-50/70 border-gray-100'}`}>
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0 ${file.color}`}>
                  {file.type}
                </div>
                <div className="min-w-0">
                  <h4 className={`text-xs font-bold truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{file.name}</h4>
                  <p className={`text-[11px] mt-0.5 truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{file.desc} · {file.size}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  const blob = new Blob([`CRM Portal 培训课件文件：${file.name}\n文件大小：${file.size}\n更新时间：2023-11-12`], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = file.name;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 transition-all ${
                  isDark ? 'bg-blue-600/30 text-blue-300 hover:bg-blue-600/50' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                }`}
              >
                <Download className="w-3.5 h-3.5" /> 下载
              </button>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
};

const DocumentPreviewMockup = ({ title, isDark }: { title: string, isDark: boolean }) => {
  const cleanTitle = title.replace(/^(SOP|DOC): /, '');
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  
  let iconText = 'W';
  let ext = '.docx';
  let bgClass = 'bg-blue-600';
  let badgeText = 'Word Document';
  
  if (cleanTitle.toLowerCase().includes('.pdf') || title.includes('.pdf') || cleanTitle.includes('手册') || cleanTitle.includes('指引')) {
    iconText = 'P'; ext = '.pdf'; bgClass = 'bg-red-600'; badgeText = 'PDF Document';
  } else if (cleanTitle.toLowerCase().includes('.ppt') || title.includes('.ppt') || cleanTitle.includes('流转图') || cleanTitle.includes('演示')) {
    iconText = 'P'; ext = '.pptx'; bgClass = 'bg-orange-600'; badgeText = 'PowerPoint Presentation';
  } else if (cleanTitle.toLowerCase().includes('.xls') || title.includes('.xls') || cleanTitle.includes('问卷') || cleanTitle.includes('汇总')) {
    iconText = 'X'; ext = '.xlsx'; bgClass = 'bg-emerald-600'; badgeText = 'Excel Workbook';
  }

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([
      `======== SharePoint 在线文档预览与导出 ========\n` +
      `文档名称：${cleanTitle}${ext}\n` +
      `文档编号：DOC-2023-0891\n` +
      `密级：内部公开 / 商业保密\n` +
      `更新时间：2023-11-12\n\n` +
      `一、文档概述\n` +
      `本文档《${cleanTitle}》系公司 CRM 系统的官方标准作业指引与技术规范文件。\n\n` +
      `二、核心规范内容\n` +
      `1. 遵循 CRM V3.2 统一定义的主数据结构与权限隔离要求。\n` +
      `2. 服务工单 (WO) 需在 15 分钟内响应，并在 24 小时内归档闭环。\n` +
      `3. 涉及敏感客户数据导出时，必须通过审批流并进行全量脱敏。\n`
    ], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanTitle}${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`已成功下载 ${cleanTitle}${ext}`);
  };

  return (
    <div className={`flex flex-col h-full min-h-[750px] animate-in fade-in duration-500 relative ${isDark ? 'bg-[#1f1f1f]' : 'bg-[#f3f2f1]'}`}>
      {/* Toast alert */}
      {toastMsg && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-xl animate-in fade-in slide-in-from-top-2">
          {toastMsg}
        </div>
      )}

      {/* SharePoint Top Header */}
      <div className={`h-12 flex items-center justify-between px-4 shrink-0 border-b relative z-20 ${isDark ? 'bg-[#323130] border-gray-700 text-gray-200' : 'bg-white border-gray-200 shadow-sm text-gray-800'}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-7 h-7 ${bgClass} rounded flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm`}>
            {iconText}
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold leading-tight truncate">{cleanTitle}{cleanTitle.endsWith(ext) ? '' : ext}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-green-500/10 text-green-600 dark:text-green-400 font-bold shrink-0">已在线保存</span>
            </div>
            <span className={`text-[10px] leading-tight truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>SharePoint Online &gt; CRM Docs &gt; 规范手册</span>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button 
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              showToast('SharePoint 文档分享链接已复制到剪贴板！');
            }}
            className={`hidden sm:flex px-3 py-1.5 text-[12px] font-bold rounded-lg items-center gap-1.5 transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700 border'}`}
          >
            <Share2 className="w-3.5 h-3.5 text-blue-500" /> 分享
          </button>
          <button 
            onClick={() => window.print()}
            className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
            title="打印文档"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button 
            onClick={handleDownload}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-sm flex items-center gap-1.5`}
            title="下载原文件"
          >
            <Download className="w-3.5 h-3.5" /> 下载文件
          </button>
        </div>
      </div>

      {/* SharePoint Sub-ribbon View Controller */}
      <div className={`h-9 px-6 flex items-center justify-between text-xs border-b shrink-0 ${isDark ? 'bg-[#282726] border-gray-800 text-gray-400' : 'bg-gray-100/70 border-gray-200/80 text-gray-600'}`}>
        <div className="flex items-center gap-4 font-medium">
          <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> 阅读视图
          </span>
          <span className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">编辑模式</span>
          <span className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">历史版本记录 (v3.2)</span>
        </div>
        <div className="text-[11px] font-mono">
          {badgeText} · 第 1 页 / 共 2 页
        </div>
      </div>

      {/* Document Body Area - Clean A4 Paper Simulation */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center">
        <div className={`w-full max-w-[850px] min-h-[1056px] shadow-xl p-8 sm:p-16 ${isDark ? 'bg-[#292929] border-gray-700 text-gray-200 shadow-black/50' : 'bg-white border-gray-200 text-gray-900 shadow-black/10'} border rounded-sm transition-colors`}>
           
           {/* Document Metadata Header Box */}
           <div className={`p-4 rounded-xl border mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${isDark ? 'bg-gray-800/60 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
             <div className="space-y-1">
               <div className="flex items-center gap-2">
                 <span className="font-bold text-blue-600 dark:text-blue-400">官方认证文件</span>
                 <span className={`text-[10px] px-2 py-0.2 rounded font-mono ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>DOC-2023-0891</span>
               </div>
               <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>责任部门：CRM 架构与标准委员会 | 密级：内部公开</p>
             </div>
             <div className="text-right text-[11px] font-mono shrink-0">
               <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>发布日期：2023-11-10</p>
               <p className="text-emerald-600 dark:text-emerald-400 font-bold">校验状态：已通过安全合规审查</p>
             </div>
           </div>

           {/* Title */}
           <h1 className={`text-2xl sm:text-3xl font-extrabold mb-6 pb-4 border-b ${isDark ? 'border-gray-700 text-white' : 'border-gray-200 text-gray-900'}`}>
             {cleanTitle}
           </h1>

           {/* Content Body */}
           <div className="space-y-6 text-xs sm:text-sm leading-relaxed">
             <section>
               <h2 className={`text-base font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                 一、文档概述与适用范围
               </h2>
               <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                 本文档为公司统一发布的 <strong>{cleanTitle}</strong> 指南。规范涵盖系统主数据管理、工单生命周期处理、高频故障处置及权限变更流程。适用于所有使用 CRM 系统的操作人员、客服代表及数据分析工程师。
               </p>
             </section>

             <section className={`p-4 rounded-xl border ${isDark ? 'bg-blue-900/10 border-blue-800/40' : 'bg-blue-50/50 border-blue-100'}`}>
               <div className="flex items-start gap-2.5">
                 <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                 <div>
                   <h3 className="font-bold text-xs text-blue-700 dark:text-blue-300 mb-1">💡 关键合规要求</h3>
                   <p className="text-xs text-blue-600/90 dark:text-blue-300/80">
                     任何跨部门或跨区域的数据调取与报表导出，均须遵守公司《信息安全管理规定》。敏感客户信息（如手机号、身份证件）必须在前端自动完成掩码脱敏处理。
                   </p>
                 </div>
               </div>
             </section>

             <section>
               <h2 className={`text-base font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                 二、标准作业流程与操作规范 (SOP)
               </h2>
               <ol className={`list-decimal pl-5 space-y-2.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                 <li><strong>环境准备与登录：</strong> 使用公司统一 SSO 账号登录 CRM 工作台，确认选择正确的 Business Unit 业务视图。</li>
                 <li><strong>工单发起与接收：</strong> 接收系统自动分派的服务工单 (WO)，必须在 15 分钟内点击【确认接单】并更新初始响应状态。</li>
                 <li><strong>故障排查与跟进：</strong> 参照 SOP排障手册 进行风险定位，并在处理记录栏逐项登记诊断步骤与排障依据。</li>
                 <li><strong>归档与闭环：</strong> 确认客户满意度回访无误后，勾选合规复选框并提交归档，工单状态变更为【已完结】。</li>
               </ol>
             </section>

             <section>
               <h2 className={`text-base font-bold mb-3 ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                 三、常见问题排查与对照表 (FAQ & Troubleshooting)
               </h2>
               <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                 <table className="w-full text-left text-xs">
                   <thead className={isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}>
                     <tr>
                       <th className="p-3 font-bold border-b dark:border-gray-700">现象 / 问题类型</th>
                       <th className="p-3 font-bold border-b dark:border-gray-700">可能原因</th>
                       <th className="p-3 font-bold border-b dark:border-gray-700">建议解决方案</th>
                     </tr>
                   </thead>
                   <tbody className={`divide-y ${isDark ? 'divide-gray-700/60' : 'divide-gray-200/60'}`}>
                     <tr>
                       <td className="p-3 font-medium">工单无法提交归档</td>
                       <td className="p-3">必填字段缺失或权限未激活</td>
                       <td className="p-3">检查带 * 号字段，联系管理员开通 WO_CLOSE 权限</td>
                     </tr>
                     <tr>
                       <td className="p-3 font-medium">BI 看板数据不同步</td>
                       <td className="p-3">缓存未刷新或增量数据拉取延时</td>
                       <td className="p-3">点击右上方【强制刷新】，或等待整点 T+1 批处理任务完成</td>
                     </tr>
                     <tr>
                       <td className="p-3 font-medium">数据导出报 403 错误</td>
                       <td className="p-3">单次导出超过 10,000 条上限</td>
                       <td className="p-3">缩小时间筛选范围分批导出，或使用后台异步导出服务</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
             </section>

             <section className={`pt-8 border-t ${isDark ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-400'} text-xs space-y-1`}>
               <p>审核人：张架构师 (系统技术总监)</p>
               <p>归档路径：SharePoint Online / Operations / Standard Operating Procedures / {cleanTitle}</p>
               <p>© 2023 CRM Operations Management. All rights reserved.</p>
             </section>
           </div>
        </div>
      </div>
    </div>
  );
};

const ArticleMockup = ({ title, isDark }: { title: string, isDark: boolean }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div>
      <h1 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
      <div className={`flex items-center gap-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4"/> 2023-10-24</span>
        <span className="flex items-center gap-1.5"><Users className="w-4 h-4"/> CRM运营团队</span>
        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4"/> 5分钟阅读</span>
      </div>
    </div>
    <div className={`h-px w-full ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
    <div className={`prose prose-blue max-w-none ${isDark ? 'prose-invert' : ''}`}>
      <p className={`text-[15px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        欢迎查阅关于 <strong>{title}</strong> 的详细指南。本文档旨在帮助用户快速掌握相关核心概念与标准操作流程（SOP），提升日常工作效率。
      </p>
      
      <h3 className={`text-lg font-bold mt-8 mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>1. 核心概念与背景</h3>
      <p className={`text-[15px] leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        在当前的业务架构中，有效管理和理解 <strong>{title}</strong> 是确保数据准确性和流程顺畅的关键。系统通过标准化的表单和自动化工作流，极大地降低了人工操作可能带来的风险。
      </p>
      
      <div className={`p-4 rounded-xl my-6 flex items-start gap-3 border ${isDark ? 'bg-blue-900/20 border-blue-800/50 text-blue-300' : 'bg-blue-50 border-blue-100 text-blue-800'}`}>
        <Lightbulb className={`w-5 h-5 mt-0.5 shrink-0 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
        <div>
          <h4 className={`font-bold mb-1 ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>关键提示</h4>
          <p className={`text-[13px] leading-relaxed ${isDark ? 'text-blue-300/80' : 'text-blue-600/80'}`}>
            请在操作前务必确认您的系统权限是否已激活，确保您已切换到正确的业务视图 (Business Unit)。
          </p>
        </div>
      </div>
      
      <h3 className={`text-lg font-bold mt-8 mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>2. 标准操作步骤</h3>
      <ul className={`list-decimal pl-5 space-y-2 mb-8 text-[15px] ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        <li>登录系统主页，在左侧导航栏定位到对应模块。</li>
        <li>点击右上角的“新建/发起”按钮，进入信息录入界面。</li>
        <li>根据带红星（*）的必填提示，完整填写所有必要的业务数据。</li>
        <li>确认无误后点击提交，并跟踪后续审批流状态。</li>
      </ul>
    </div>
  </div>
);

const VideoMockup = ({ title, isDark }: { title: string, isDark: boolean }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <h1 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
    {/* Player */}
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gray-900 group cursor-pointer shadow-lg">
      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80" alt="Video cover" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-blue-600/90 flex items-center justify-center shadow-2xl group-hover:bg-blue-500 transition-colors">
          <Play className="w-10 h-10 text-white ml-2" fill="currentColor" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="h-1.5 w-full bg-white/30 rounded-full overflow-hidden mb-3">
          <div className="h-full w-1/3 bg-blue-500 rounded-full"></div>
        </div>
        <div className="flex justify-between items-center text-white/90 text-[13px] font-medium">
          <span>05:12 / 15:30</span>
          <span>高清 1080P</span>
        </div>
      </div>
    </div>
    
    {/* Course Details Sections (Stacked) */}
    <div className="space-y-10 pt-4">
      {/* 课程简介 */}
      <section>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <FileText className="w-5 h-5 text-blue-500" />
          课程简介
        </h3>
        <div className={`text-[14px] leading-relaxed p-5 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700 text-gray-400' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>
          <p>本课程将为您系统演示 <strong>{title}</strong> 的完整操作流程。通过真实的系统录屏和步骤讲解，帮助您在 15 分钟内掌握该模块的所有核心功能，避免在实际操作中出现常见错误，提升您的业务处理效率。</p>
          <div className="mt-4 flex gap-2">
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-white border text-gray-600'}`}>#系统培训</span>
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-white border text-gray-600'}`}>#新手必看</span>
          </div>
        </div>
      </section>

      {/* 章节目录 */}
      <section>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <List className="w-5 h-5 text-purple-500" />
          章节目录
        </h3>
        <div className={`rounded-xl border overflow-hidden ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100'}`}>
          {[
            { title: '功能概述与背景介绍', time: '00:00' },
            { title: '系统界面与核心模块导航', time: '02:15' },
            { title: '实操演示：常见业务场景处理', time: '05:30' },
            { title: '高级配置与自定义报表', time: '10:45' },
            { title: '总结与课后答疑', time: '14:20' }
          ].map((chapter, i) => (
            <div key={i} className={`flex items-center justify-between p-3.5 border-b last:border-0 ${isDark ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-50 hover:bg-gray-50'} transition-colors cursor-pointer group`}>
               <div className="flex items-center gap-3">
                 <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>{i + 1}</div>
                 <span className={`text-[14px] font-medium ${isDark ? 'text-gray-300 group-hover:text-blue-400' : 'text-gray-700 group-hover:text-blue-600'}`}>{chapter.title}</span>
               </div>
               <div className="flex items-center gap-3">
                 <span className={`text-[12px] font-mono ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{chapter.time}</span>
                 <Play className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* 课件下载 */}
      <section>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
          <Download className="w-5 h-5 text-teal-500" />
          课件下载
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: `${title} 课程讲义完整版.pdf`, size: '3.2 MB', icon: FileText, color: 'text-red-500', bg: 'bg-red-500/10' },
            { name: `${title} 操作规范清单.xlsx`, size: '1.1 MB', icon: FileText, color: 'text-green-500', bg: 'bg-green-500/10' }
          ].map((file, i) => (
            <div key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer group ${isDark ? 'bg-gray-800/50 border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:shadow-md hover:border-blue-100'}`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${file.bg} ${file.color}`}>
                   <file.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-[14px] font-bold mb-0.5 ${isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-600'}`}>{file.name}</h4>
                  <p className={`text-[12px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{file.size}</p>
                </div>
              </div>
              <Download className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

const DocLibraryMockup = ({ isDark }: { isDark: boolean }) => {
  const [activeTab, setActiveTab] = React.useState('全部');
  const [searchQuery, setSearchQuery] = React.useState('');
  const tabs = ['全部', '精选推荐', '培训手册', '流程规范', '模板与表格'];

  const docs = [
    { id: '1', title: 'CRM V3.2 用户操作手册', desc: '提供完善的系统操作管理能力与详细的图文指南', size: '2.4 MB', type: 'pdf', category: '培训手册', color: 'bg-orange-500' },
    { id: '2', title: '客服代表话术规范', desc: '高性能、高标准的客户沟通话术范本，快速上手', size: '1.8 MB', type: 'pdf', category: '培训手册', color: 'bg-teal-500' },
    { id: '3', title: '业务流程流转图', desc: '满足对业务流转的隔离和规范要求，清晰直观', size: '1.1 MB', type: 'ppt', category: '流程规范', color: 'bg-red-500' },
    { id: '4', title: '主数据字段规范', desc: '自动调整数据规范标准，避免录入过程中的错误', size: '856 KB', type: 'doc', category: '流程规范', color: 'bg-blue-500' },
    { id: '5', title: 'Q4 常见问题汇总', desc: '提供工单系统常见答疑与高频故障的完整解决方案', size: '1.5 MB', type: 'xls', category: '模板与表格', color: 'bg-blue-600' },
    { id: '6', title: '满意度调查问卷', desc: '标准的客户满意度调研模板与回访流程操作指南', size: '1.2 MB', type: 'doc', category: '模板与表格', color: 'bg-purple-500' },
    { id: '7', title: '新员工入职指引', desc: '帮助新员工随时随地快速了解系统架构的向导手册', size: '3.5 MB', type: 'pdf', category: '精选推荐', color: 'bg-orange-500' },
    { id: '8', title: '信息安全管理规定', desc: '公司内部数据脱敏与信息安全的高级别合规要求', size: '2.1 MB', type: 'pdf', category: '精选推荐', color: 'bg-teal-500' },
  ];

  const filteredDocs = docs.filter(d => {
    const matchesTab = activeTab === '全部' || d.category === activeTab;
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="animate-in fade-in duration-500 -mt-2">
      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <div className={`relative flex items-center w-full h-12 rounded-full border transition-all ${
          isDark 
            ? 'bg-gray-800/80 border-gray-700 focus-within:border-gray-600 focus-within:bg-gray-800' 
            : 'bg-gray-50/50 border-gray-200 focus-within:border-blue-300 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]'
        }`}>
          <div className="pl-5 pr-3 text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="搜索文档名称或描述..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 h-full bg-transparent border-none outline-none text-[14px] font-medium ${
              isDark ? 'text-gray-100 placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
            }`}
          />
        </div>
      </div>

      {/* Top Navigation Tabs */}
      <div className={`flex flex-wrap justify-center gap-6 md:gap-12 mb-10 border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 text-[15px] relative transition-colors ${
              activeTab === tab
                ? `font-bold ${isDark ? 'text-white' : 'text-gray-900'}`
                : `font-medium ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-500 hover:text-gray-800'}`
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-t-full ${isDark ? 'bg-white' : 'bg-gray-900'}`} />
            )}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredDocs.map(doc => (
          <div
            key={doc.id}
            onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'DOC: ' + doc.title } }))}
            className={`group relative p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'bg-gray-800/40 hover:bg-gray-800 border border-transparent hover:border-gray-700 hover:shadow-2xl' 
                : 'bg-gray-50/30 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]'
            }`}
          >
            {/* Action Buttons (Hover Reveal) */}
            <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">
              <button 
                onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'DOC: ' + doc.title } })); }}
                className={`p-1.5 rounded-full shadow-sm transition-colors ${isDark ? 'bg-gray-700 text-gray-300 hover:text-white hover:bg-gray-600' : 'bg-white border border-gray-100 text-gray-500 hover:text-blue-600 hover:bg-blue-50'}`}
                title="预览"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'DOC: ' + doc.title } })); }}
                className={`p-1.5 rounded-full shadow-sm transition-colors ${isDark ? 'bg-gray-700 text-gray-300 hover:text-white hover:bg-gray-600' : 'bg-white border border-gray-100 text-gray-500 hover:text-blue-600 hover:bg-blue-50'}`}
                title="下载"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* Center Icon */}
            <div className={`w-[60px] h-[60px] rounded-[18px] flex items-center justify-center text-white mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500 ${doc.color}`}>
              <FileText className="w-7 h-7" />
            </div>

            {/* Text Content */}
            <h3 className={`text-[15px] font-bold mb-2.5 ${isDark ? 'text-gray-100 group-hover:text-white' : 'text-gray-900 group-hover:text-blue-600'} transition-colors`}>{doc.title}</h3>
            <p className={`text-[12px] leading-relaxed line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{doc.desc}</p>
            
            {/* Footer Metadata */}
            <div className={`mt-6 text-[11px] font-bold tracking-wider px-3 py-1.5 rounded-lg transition-colors ${isDark ? 'bg-gray-900/50 text-gray-500' : 'bg-gray-100/50 text-gray-400 group-hover:bg-gray-100 group-hover:text-gray-500'}`}>
              {doc.type.toUpperCase()} · {doc.size}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ReportListMockup = ({ isDark }: { isDark: boolean }) => {
  const [favorites, setFavorites] = useState<FavoriteRecord[]>(() => getFavoritesFromStorage());
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleFavoritesChanged = (e: any) => {
      if (e.detail?.favorites) {
        setFavorites(e.detail.favorites);
      } else {
        setFavorites(getFavoritesFromStorage());
      }
    };
    window.addEventListener('bi_favorites_changed', handleFavoritesChanged);
    return () => {
      window.removeEventListener('bi_favorites_changed', handleFavoritesChanged);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleToggleFavorite = (e: React.MouseEvent, report: BIReport) => {
    e.stopPropagation();
    const isNowFav = toggleReportFavorite(report.id);
    setFavorites(getFavoritesFromStorage());
    if (isNowFav) {
      showToast(`已将「${report.title}」加入收藏，将优先展示在首页`);
    } else {
      showToast(`已取消收藏「${report.title}」`);
    }
  };

  const categories = ['全部', '销售与商机', '服务与工单', '供应链与备件', '经营与效能', '质量与售后'];

  // 排序后的收藏列表（按收藏时间倒序）
  const sortedFavorites = useMemo(() => {
    return [...favorites].sort((a, b) => b.favoritedAt - a.favoritedAt);
  }, [favorites]);

  // 获得首页展示的前4个报表ID
  const top4HomepageIds = useMemo(() => {
    const ids: string[] = [];
    for (const fav of sortedFavorites) {
      ids.push(fav.id);
      if (ids.length === 4) break;
    }
    return ids;
  }, [sortedFavorites]);

  const filteredReports = useMemo(() => {
    return ALL_BI_REPORTS.filter(report => {
      const isFav = favorites.some(f => f.id === report.id);
      if (showOnlyFavorites && !isFav) return false;
      if (activeCategory !== '全部' && report.category !== activeCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = report.title.toLowerCase().includes(q);
        const matchDesc = report.desc.toLowerCase().includes(q);
        const matchCat = report.category.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchCat) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, showOnlyFavorites, favorites]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl bg-gray-900 text-white text-[13px] font-medium border border-gray-700 animate-in slide-in-from-top-2 duration-200">
          <Check className="w-4 h-4 text-green-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Power BI 报表中心</h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            每日凌晨 02:00 自动同步全量业务数据。点击卡片可查看对应分析看板与导出明细。
          </p>
        </div>

        {/* 收藏提示卡片 */}
        <div className={`px-4 py-2.5 rounded-xl border flex items-center gap-2.5 text-[12px] shrink-0 ${
          isDark 
            ? 'bg-amber-950/20 border-amber-800/40 text-amber-300' 
            : 'bg-amber-50/80 border-amber-200/80 text-amber-800'
        }`}>
          <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
          <span>首页「BI报表」按<strong>最近收藏时间</strong>自动显示前 4 个报表</span>
        </div>
      </div>

      {/* 搜索与筛选工具栏 */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* 搜索框 */}
          <div className={`relative flex-1 flex items-center h-10 rounded-xl border transition-all ${
            isDark 
              ? 'bg-gray-800 border-gray-700 focus-within:border-blue-500' 
              : 'bg-gray-50 border-gray-200 focus-within:border-blue-400 focus-within:bg-white'
          }`}>
            <Search className="w-4 h-4 text-gray-400 ml-3 shrink-0" />
            <input 
              type="text"
              placeholder="搜索报表名称、业务分类或指标关键字..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full h-full bg-transparent px-2.5 text-[13px] outline-none ${
                isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'
              }`}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-1 mr-2 text-gray-400 hover:text-gray-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 只看已收藏筛选按钮 */}
          <button
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
            className={`h-10 px-4 rounded-xl text-[13px] font-medium flex items-center gap-2 transition-all border shrink-0 ${
              showOnlyFavorites
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : isDark
                  ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${showOnlyFavorites ? 'fill-white' : 'text-amber-500 fill-amber-500'}`} />
            <span>只看已收藏 ({favorites.length})</span>
          </button>
        </div>

        {/* 分类 Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = !showOnlyFavorites && activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setShowOnlyFavorites(false);
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                      ? 'bg-gray-800/80 text-gray-400 hover:bg-gray-700 hover:text-gray-200 border border-gray-700/60'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 border border-gray-200/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 报表卡片列表 */}
      {filteredReports.length === 0 ? (
        <div className={`p-12 text-center rounded-2xl border ${isDark ? 'bg-gray-800/40 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
          <BarChart3 className="w-10 h-10 mx-auto text-gray-400 mb-3 opacity-60" />
          <h3 className={`text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>未找到匹配的报表</h3>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            {showOnlyFavorites ? '您尚未收藏任何该分类下的报表，可点击报表卡片右上角星标添加收藏' : '请尝试调整搜索关键词或分类筛选'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredReports.map((report) => {
            const isFav = favorites.some(f => f.id === report.id);
            const top4Index = top4HomepageIds.indexOf(report.id);
            const isTop4 = isFav && top4Index !== -1;

            return (
              <div 
                key={report.id} 
                onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: { title: 'BI: ' + report.title } }))} 
                className={`p-5 rounded-2xl border cursor-pointer transition-all group flex flex-col justify-between relative ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 hover:border-blue-500/50 hover:bg-gray-750 hover:shadow-lg hover:shadow-blue-950/20' 
                    : 'bg-white border-gray-100 hover:shadow-md hover:border-blue-200'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Title + Star button */}
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isDark ? report.bg.replace('50', '900/50') + ' ' + report.color : report.bg + ' ' + report.color
                      }`}>
                        <report.icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className={`font-bold text-[14px] sm:text-[15px] truncate transition-colors ${
                            isDark ? 'text-gray-100 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-600'
                          }`}>
                            {report.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[11px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            {report.category}
                          </span>
                          {report.tag && (
                            <span className={`px-1.5 py-0.2 text-[10px] font-bold rounded ${
                              isDark ? 'bg-blue-900/40 text-blue-300' : 'bg-blue-50 text-blue-600'
                            }`}>
                              {report.tag}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 收藏按钮 */}
                    <button
                      onClick={(e) => handleToggleFavorite(e, report)}
                      title={isFav ? '点击取消收藏' : '点击收藏（将优先展示在首页）'}
                      className={`p-2 rounded-xl transition-all shrink-0 ${
                        isFav 
                          ? isDark 
                            ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30' 
                            : 'bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-200'
                          : isDark
                            ? 'bg-gray-700/50 text-gray-400 hover:text-amber-400 hover:bg-gray-700'
                            : 'bg-gray-50 text-gray-400 hover:text-amber-500 hover:bg-amber-50 border border-transparent hover:border-amber-200'
                      }`}
                    >
                      <Star className={`w-4 h-4 transition-transform group-hover:scale-110 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                  </div>

                  {/* Description */}
                  <p className={`text-[12.5px] leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {report.desc}
                  </p>
                </div>

                {/* Bottom Footer Metadata */}
                <div className={`pt-3 border-t flex items-center justify-between text-[11px] font-medium ${
                  isDark ? 'border-gray-700/70 text-gray-500' : 'border-gray-50 text-gray-400'
                }`}>
                  <div className="flex items-center gap-2">
                    {isTop4 ? (
                      <span className={`px-2 py-0.5 rounded-md font-semibold text-[10px] flex items-center gap-1 ${
                        isDark ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/40' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        <Check className="w-3 h-3 text-emerald-500" />
                        首页展示第 {top4Index + 1} 位
                      </span>
                    ) : isFav ? (
                      <span className={`px-2 py-0.5 rounded-md text-[10px] ${
                        isDark ? 'bg-amber-950/30 text-amber-400' : 'bg-amber-50 text-amber-700'
                      }`}>
                        已收藏
                      </span>
                    ) : (
                      <span>未收藏</span>
                    )}
                  </div>

                  <span className={`transition-colors group-hover:text-blue-500 flex items-center gap-1 ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    打开看板 &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// START_MOCKUPS
const NewsListMockup = ({ isDark }: { isDark: boolean }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>CRM动态中心</h1>
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="space-y-4">
          {[
            { tag: '产品发布', title: 'CRM V3.2 新版本上线通知', date: '2023-11-20', desc: '本次升级重点优化了销售漏斗和移动端报表...' },
            { tag: '系统维护', title: '本周末系统升级维护公告', date: '2023-11-18', desc: '为了提供更好的服务，系统将于周六凌晨进行例行维护...' },
            { tag: '最佳实践', title: '如何提升大客户跟进转化率', date: '2023-11-15', desc: '分享各区域Top Sales的客户跟进技巧和CRM系统使用经验...' },
            { tag: '产品发布', title: '智能助手 e-TELer 正式上线', date: '2023-11-10', desc: '全新AI助手，支持语音录入、自动总结会议纪要...' },
            { tag: '培训通知', title: '12月线上系统操作赋能培训', date: '2023-11-05', desc: '涵盖客户管理、商机推进、服务工单等全流程模块...' }
          ].map((item, i) => (
            <div key={i} className={`p-4 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-gray-50 border-gray-100 hover:bg-blue-50/50'} transition-colors cursor-pointer group`}>
               <div className="flex items-center gap-3 mb-2">
                 <span className={`px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide ${isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>{item.tag}</span>
                 <h4 className={`text-[15px] font-bold ${isDark ? 'text-gray-100 group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'} transition-colors`}>{item.title}</h4>
               </div>
               <div className="flex items-center justify-between">
                 <p className={`text-[13px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.desc}</p>
                 <span className={`text-[12px] font-medium shrink-0 ml-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{item.date}</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const allFaqData = [
  { id: 1, category: '操作咨询', question: '为什么无法关闭WO？', views: 342, answer: '通常有以下原因：1. 必填字段未填写（如故障处理结果、工时记录）。2. WO状态不符合关闭条件。3. 存在未完成的审批流。4. 关联的 Parts 备件领用未完成核销。查看SOP ->' },
  { id: 2, category: '系统问题', question: '设备/客户创建失败或提示网络错误怎么办？', views: 256, answer: '请检查是否填写了所有必填字段（红星标记），或者该设备/客户统一社会信用代码在系统中已经存在避免重复建档。若提示 500/网络超时，请稍后重试或联系系统管理员。查看SOP ->' },
  { id: 3, category: '系统问题', question: 'CRM登录异常或页面白屏怎么办？', views: 198, answer: '请尝试清理浏览器缓存或使用无痕模式。如果仍然报错，请检查您的域账号密码是否过期，或确认单点登录(SSO)网关状态。查看SOP ->' },
  { id: 4, category: '操作咨询', question: '服务工单为什么不能提交？', views: 167, answer: '请确保服务工单中的必填字段（如故障原因、处理措施、客户签字）均已完整填写，并且关联任务均已确认关闭。查看SOP ->' },
  { id: 5, category: '账号权限', question: '如何申请CRM权限？', views: 142, answer: '在"工具中心 -> 权限申请"提交申请，选择所需角色并填写理由，经直属上级与业务运营两级审批后自动开通，通常 1 个工作日内完成。查看SOP ->' },
  { id: 6, category: '账号权限', question: '忘记密码如何找回？', views: 135, answer: '在登录界面点击"忘记密码"，输入绑定的企业邮箱或手机号获取动态验证码即可完成重置；若手机号变更请联系IT服务台人工处理。查看SOP ->' },
  { id: 7, category: '业务咨询', question: '客户信息录入后可以修改吗？', views: 128, answer: '创建人或负责销售可在客户详情页点击"编辑"直接修改基本信息；核心工商信息与财务抬头修改需提交工商变更审批。查看SOP ->' },
  { id: 8, category: '数据问题', question: '如何查看团队成员的销售业绩？', views: 119, answer: '销售主管可进入"BI报表中心 -> 团队业绩看板"，按时间、区域和产品线筛选查看销售漏斗与达标率，支持一键导出Excel明细。查看SOP ->' },
  { id: 9, category: '业务咨询', question: '如何将客户转移给其他销售跟进？', views: 112, answer: '在客户列表中勾选目标客户，点击批量操作中的"公海转移/移交销售"，选择接收人并注明移交原因后提交，接收人确认后即可生效。查看SOP ->' },
  { id: 10, category: '数据问题', question: '怎样导出自定义报表数据？', views: 98, answer: '在任意列表页或BI看板右上方点击"导出数据"按钮，选择需要导出的字段和时间范围，系统将在后台生成并在消息中心提供下载链接。查看SOP ->' },
  { id: 11, category: '业务咨询', question: '服务工单处理超时如何申诉？', views: 89, answer: '在超时工单详情页点击右上角"申诉"，选择超时原因（如等待客户备件、疫情不可抗力）并上传沟通凭证，经服务总监审批后可核销超时扣分。查看SOP ->' },
  { id: 12, category: '操作咨询', question: 'Parts备件领用退库如何操作？', views: 82, answer: '在工单详情中点击"备件管理 -> 申请领用"，出库扫描序列号；若未使用完可点击"退库扫码"，原路退回区域备件中心库。查看SOP ->' },
  { id: 13, category: '业务咨询', question: '公海客户认领规则是什么？', views: 76, answer: '每位销售每月最多认领 15 个公海客户，认领后须在 7 个工作日内添加首次跟进记录，否则系统将自动释放回公海池。查看SOP ->' },
  { id: 14, category: '系统问题', question: '移动端扫码插件无法识别条码怎么办？', views: 65, answer: '请检查手机相机权限是否已向CRM App开放；确保条形码表面平整无反光。如持续无法识别可切换为手动输入序列号模式。查看SOP ->' },
  { id: 15, category: '业务咨询', question: '客户未签字能强制结单吗？', views: 58, answer: '常规工单必须取得客户电子签名或纸质服务报告拍照上传；特殊远程支持工单可选择"客户线上短信确认"作为结单凭证。查看SOP ->' },
  { id: 16, category: '数据问题', question: '销售漏斗转化率计算口径是什么？', views: 52, answer: '转化率 = 本期进入下一阶段的商机金额 / 上一阶段初始商机总金额。系统每周日晚24:00自动重算本周与本月的阶段转化率。查看SOP ->' },
  { id: 17, category: '数据问题', question: '报表数据与工单列表总数对不上？', views: 49, answer: 'BI报表采用 T+1 离线同步机制，非实时直连数据库。每日凌晨 02:00 自动更新前一日全量数据，日间新增数据将于次日看板体现。查看SOP ->' },
  { id: 18, category: '操作咨询', question: '如何发起跨部门服务工单转派？', views: 43, answer: '在当前工单的流转操作栏选择"转派工单"，选择目标支持部门与工程师，并附带故障排查交接备注，系统将自动发短信通知接收人。查看SOP ->' },
];

const FAQListMockup = ({ isDark }: { isDark: boolean }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');
  const [openId, setOpenId] = useState<number | null>(1);
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const categories = ['全部', '操作咨询', '业务咨询', '系统问题', '数据问题', '账号权限'];

  const filteredFaqs = useMemo(() => {
    return allFaqData.filter(item => {
      const matchCategory = activeCategory === '全部' || item.category === activeCategory;
      const matchSearch = searchQuery.trim() === '' || 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [searchQuery, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredFaqs.length / itemsPerPage));
  const currentPage = Math.min(page, totalPages);
  const currentFaqs = filteredFaqs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setPage(1);
  };

  const getRankStyle = (rank: number) => {
    if (rank === 1) return isDark ? 'bg-red-900/40 text-red-400' : 'bg-red-100 text-red-600';
    if (rank === 2) return isDark ? 'bg-orange-900/40 text-orange-400' : 'bg-orange-100 text-orange-600';
    if (rank === 3) return isDark ? 'bg-yellow-900/40 text-yellow-500' : 'bg-amber-100 text-amber-600';
    return isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header with Title and Search Input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>常见问题大全 (FAQ)</h1>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            汇集高频业务问题与标准处理 SOP，支持快速检索与自助答疑
          </p>
        </div>

        {/* Top Search Bar */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="搜索常见问题、关键字或操作疑惑..."
            className={`w-full pl-9 pr-8 py-2.5 rounded-xl text-xs sm:text-sm border transition-all ${
              isDark 
                ? 'bg-gray-800/80 border-gray-700 text-gray-200 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500' 
                : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-sm'
            }`}
          />
          <Search className={`w-4 h-4 absolute left-3 top-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
          {searchQuery && (
            <button 
              onClick={() => handleSearchChange('')}
              className={`absolute right-2.5 top-2.5 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const count = cat === '全部' 
            ? allFaqData.length 
            : allFaqData.filter(f => f.category === cat).length;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                  : isDark
                  ? 'bg-gray-800/80 text-gray-400 hover:bg-gray-700 hover:text-gray-200 border border-gray-700/60'
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900 border border-gray-200/50'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-white/20 text-white' : isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-200/80 text-gray-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* FAQ Accordion List */}
      <div className={`rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'} overflow-hidden`}>
        {currentFaqs.length === 0 ? (
          <div className="p-12 text-center">
            <Search className={`w-8 h-8 mx-auto mb-3 opacity-30 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>未找到相关常见问题</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('全部'); }}
              className="mt-3 text-xs text-blue-600 hover:underline"
            >
              清除搜索条件
            </button>
          </div>
        ) : (
          currentFaqs.map((faq, index) => {
            const globalIndex = (currentPage - 1) * itemsPerPage + index + 1;
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={`border-b ${isDark ? 'border-gray-700/50' : 'border-gray-50'} last:border-0`}>
                <button
                  className={`w-full px-5 py-4 flex items-center justify-between transition-colors text-left ${isDark ? 'hover:bg-gray-700/30' : 'hover:bg-gray-50'}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 pr-2">
                    <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold shrink-0 ${getRankStyle(globalIndex)}`}>
                      {globalIndex}
                    </div>
                    <span className={`text-sm transition-colors truncate ${isOpen ? 'text-blue-600 font-bold' : isDark ? 'text-gray-200' : 'text-gray-800 font-medium'}`}>
                      {faq.question}
                    </span>
                    <div className={`hidden sm:flex items-center gap-1 text-[11px] font-medium shrink-0 ${isDark ? 'text-orange-400' : 'text-red-500'}`}>
                      <Flame className="w-3.5 h-3.5" />
                      <span>{faq.views}人问过</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[11px] px-2 py-0.5 rounded font-medium hidden md:inline-block ${
                      isDark ? 'bg-gray-700/60 text-gray-400' : 'bg-slate-100 text-gray-500'
                    }`}>
                      {faq.category}
                    </span>
                    {isOpen ? (
                      <ChevronUp className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                    ) : (
                      <ChevronDown className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                    )}
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className={`px-5 sm:px-[3.25rem] pb-5 pt-0 text-[13px] leading-relaxed font-normal ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {faq.answer.split('查看SOP ->').map((part, pIdx, array) => (
                      <span key={pIdx}>
                        {part}
                        {pIdx === array.length - 1 && faq.answer.includes('查看SOP ->') && (
                          <span 
                            className="font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer inline-flex items-center ml-1"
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
          })
        )}
      </div>

      {/* Bottom Pagination & Count Info */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          共找到 <span className="font-bold text-blue-600">{filteredFaqs.length}</span> 条常见问题
          {totalPages > 1 && `（第 ${currentPage} / ${totalPages} 页）`}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1 transition-colors ${
                currentPage === 1 
                  ? 'opacity-40 cursor-not-allowed border-transparent' 
                  : isDark 
                  ? 'bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" /> 上一页
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pNum = i + 1;
              const isCurr = pNum === currentPage;
              return (
                <button
                  key={pNum}
                  onClick={() => setPage(pNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    isCurr
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                      : isDark
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700/60'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-sm'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1 transition-colors ${
                currentPage === totalPages 
                  ? 'opacity-40 cursor-not-allowed border-transparent' 
                  : isDark 
                  ? 'bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              下一页 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const KnowledgeListMockup = ({ title, isDark }: { title: string, isDark: boolean }) => {
  const cleanTitle = title.replace('KNOW: ', '');
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6">
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{cleanTitle}</h1>
        <span className={`text-[12px] px-2.5 py-1 rounded-full font-bold ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>专区内容</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { title: 'DOC: ' + cleanTitle + ' - 指南文档 ' + i + '.pdf' } }))} className={`p-5 rounded-2xl border flex items-start gap-4 transition-all cursor-pointer group ${isDark ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-white border-gray-100 hover:shadow-md hover:border-blue-100'}`}>
            <div className={`p-2.5 rounded-lg ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
               <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className={`text-[15px] font-bold mb-1 ${isDark ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-600'}`}>标准操作指引 {i}</h4>
              <p className={`text-[12px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>详细介绍 {cleanTitle} 的相关操作步骤与规范要求，适合业务人员阅读。</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
const DashboardMockup = ({ title, isDark }: { title: string, isDark: boolean }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
      <button className={`px-4 py-2 rounded-lg text-[13px] font-bold flex items-center gap-2 transition-colors ${isDark ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'}`}>
        <Download className="w-4 h-4" /> 导出报表
      </button>
    </div>

    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        { label: '总访问量', value: '124,592', trend: '+12.5%', isUp: true },
        { label: '本周活跃', value: '8,432', trend: '+5.2%', isUp: true },
        { label: '平均处理时长', value: '2.4h', trend: '-1.2%', isUp: false },
        { label: '目标达成率', value: '94.2%', trend: '+2.1%', isUp: true },
      ].map((kpi, i) => (
        <div key={i} className={`p-5 rounded-2xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className={`text-[13px] font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{kpi.label}</div>
          <div className="flex items-end justify-between">
            <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</div>
            <div className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${kpi.isUp ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600') : (isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600')}`}>
              {kpi.trend}
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Charts area */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className={`lg:col-span-2 p-6 rounded-2xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <h3 className={`text-[15px] font-bold mb-6 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>近期趋势分析</h3>
        <div className="h-64 flex items-end gap-2 px-2 pb-6 border-b border-l border-dashed border-gray-200/50 relative">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end items-center group relative h-full">
              <div 
                className={`w-full rounded-t transition-all duration-300 hover:opacity-80 cursor-pointer ${isDark ? 'bg-blue-500' : 'bg-blue-500'}`} 
                style={{ height: `${h}%` }}
              ></div>
              <div className={`text-[10px] mt-2 font-medium opacity-0 group-hover:opacity-100 absolute -bottom-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>M{i+1}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <h3 className={`text-[15px] font-bold mb-6 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>分布占比</h3>
        <div className="h-48 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full border-[16px] border-blue-500 border-r-purple-500 border-b-teal-500 relative flex items-center justify-center">
            <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>100%</span>
          </div>
        </div>
        <div className="mt-6 space-y-3 px-4">
          {['亚太区 45%', '欧洲区 30%', '北美区 25%'].map((txt, i) => (
            <div key={i} className="flex items-center justify-between text-[13px] font-medium">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${i===0?'bg-blue-500':i===1?'bg-purple-500':'bg-teal-500'}`}></div>
                <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{txt.split(' ')[0]}</span>
              </div>
              <span className={`font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{txt.split(' ')[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PlanCenterMockup = ({ isDark }: { isDark: boolean }) => {
  const [activeTab, setActiveTab] = React.useState('全部');
  const [searchQuery, setSearchQuery] = React.useState('');
  const tabs = ['全部', '新员工入职培训', '产品专项进阶培训'];

  const planCategories = [
    {
      title: '新员工入职培训',
      icon: Users,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      plans: [
        { 
          id: '1', 
          theme: 'CRM系统操作规范与实战', 
          target: '2023届第四季度入职新员工',
          instructor: '王讲师 (资深产品专家)',
          status: '进行中',
          sessions: [
            { time: '2023-11-10 14:00-16:00', location: '线上会议室A', status: '已结束' },
            { time: '2023-11-12 14:00-16:00', location: '北京总部301', status: '报名中' }
          ],
          agenda: [
            { time: '14:00-14:30', topic: 'CRM系统整体框架介绍' },
            { time: '14:30-15:30', topic: '服务工单(WO)全生命周期实操' },
            { time: '15:30-16:00', topic: '在线答疑与随堂测验' }
          ],
          result: '第一期通过率 98% (平均分 88分)'
        }
      ]
    },
    {
      title: '产品专项进阶培训',
      icon: Award,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      plans: [
        { 
          id: '2', 
          theme: 'BI报表与数据分析高级指南', 
          target: '各区域销售经理及数据分析师',
          instructor: '李分析师 (数据团队负责人)',
          status: '即将开始',
          sessions: [
            { time: '2023-11-20 15:00-17:00', location: '线上会议室B', status: '报名中' }
          ],
          agenda: [
            { time: '15:00-16:00', topic: '自定义大盘搭建与指标配置' },
            { time: '16:00-17:00', topic: '漏斗模型分析与实战案例' }
          ],
          result: '暂无记录 (未开始)'
        }
      ]
    }
  ];

  const filteredCategories = planCategories
    .filter(cat => activeTab === '全部' || cat.title === activeTab)
    .map(cat => ({
      ...cat,
      plans: cat.plans.filter(plan => 
        plan.theme.toLowerCase().includes(searchQuery.toLowerCase()) || 
        plan.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plan.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(cat => cat.plans.length > 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>培训计划中心</h1>
          <p className={`text-[14px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>查看详细的培训安排、课程议程及考试结果</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto">
        <div className={`relative flex items-center w-full h-12 rounded-full border transition-all ${
          isDark 
            ? 'bg-gray-800/80 border-gray-700 focus-within:border-gray-600 focus-within:bg-gray-800' 
            : 'bg-gray-50/50 border-gray-200 focus-within:border-blue-300 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]'
        }`}>
          <div className="pl-5 pr-3 text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="搜索培训主题、对象或讲师..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 h-full bg-transparent border-none outline-none text-[14px] font-medium ${
              isDark ? 'text-gray-100 placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
            }`}
          />
        </div>
      </div>

      {/* Top Navigation Tabs */}
      <div className={`flex flex-wrap justify-center gap-6 md:gap-12 mb-10 border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 text-[15px] relative transition-colors ${
              activeTab === tab
                ? `font-bold ${isDark ? 'text-white' : 'text-gray-900'}`
                : `font-medium ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-500 hover:text-gray-800'}`
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-t-full ${isDark ? 'bg-white' : 'bg-gray-900'}`} />
            )}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filteredCategories.length === 0 ? (
          <div className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>没有找到匹配的培训计划</div>
        ) : (
          filteredCategories.map((cat, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.bg} ${cat.color}`}>
                <cat.icon className="w-5 h-5" />
              </div>
              <h2 className={`text-lg font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{cat.title}</h2>
            </div>
            
            <div className="space-y-6">
              {cat.plans.map(plan => (
                <div key={plan.id} className={`p-5 rounded-xl border ${isDark ? 'bg-gray-900/50 border-gray-700' : 'bg-gray-50/50 border-gray-200'}`}>
                   {/* Header */}
                   <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200/50 dark:border-gray-700/50">
                     <h3 className={`text-lg font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{plan.theme}</h3>
                     <span className={`px-2.5 py-1 rounded-full text-[12px] font-bold ${
                       plan.status === '进行中' 
                         ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600')
                         : (isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600')
                     }`}>{plan.status}</span>
                   </div>
                   
                   {/* Info Grid */}
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                     <div className="flex items-start gap-3">
                       <Users className={`w-4 h-4 mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                       <div>
                         <div className={`text-[12px] ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>培训对象</div>
                         <div className={`text-[14px] font-medium mt-0.5 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{plan.target}</div>
                       </div>
                     </div>
                     <div className="flex items-start gap-3">
                       <GraduationCap className={`w-4 h-4 mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                       <div>
                         <div className={`text-[12px] ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>培训讲师</div>
                         <div className={`text-[14px] font-medium mt-0.5 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{plan.instructor}</div>
                       </div>
                     </div>
                   </div>

                   {/* Sessions & Agenda */}
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                     {/* Sessions */}
                     <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
                       <h4 className={`text-[13px] font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                         <Calendar className="w-4 h-4 text-purple-500" />
                         场次安排
                       </h4>
                       <div className="space-y-3">
                         {plan.sessions.map((session, i) => (
                           <div key={i} className="flex justify-between items-center text-[13px]">
                             <div className="flex flex-col">
                               <span className={isDark ? 'text-gray-300' : 'text-gray-800'}>{session.time}</span>
                               <span className={`text-[12px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{session.location}</span>
                             </div>
                             <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${session.status === '已结束' ? (isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500') : (isDark ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-100 text-orange-600')}`}>{session.status}</span>
                           </div>
                         ))}
                       </div>
                     </div>

                     {/* Agenda */}
                     <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
                       <h4 className={`text-[13px] font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                         <List className="w-4 h-4 text-teal-500" />
                         🚀 课程路径与学习单元
                       </h4>
                       <div className="space-y-2">
                         {plan.agenda.map((ag, i) => (
                           <div key={i} className="flex items-start gap-3 text-[13px]">
                             <span className={`font-mono shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{ag.time}</span>
                             <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{ag.topic}</span>
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>

                   {/* Results */}
                   <div className={`p-3.5 rounded-lg flex items-center justify-between ${isDark ? 'bg-blue-900/10 border border-blue-900/30' : 'bg-blue-50/50 border border-blue-100'}`}>
                     <div className="flex items-center gap-2">
                       <Award className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-blue-500'}`} />
                       <span className={`text-[13px] font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>培训结果:</span>
                       <span className={`text-[13px] ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>{plan.result}</span>
                     </div>
                     <button className={`text-[12px] font-bold flex items-center gap-1 transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-blue-600'}`}>
                       查看记录 <ChevronRight className="w-3 h-3" />
                     </button>
                   </div>
                </div>
              ))}
            </div>
          </div>
          ))
        )}
      </div>
    </div>
  );
};

export default function DetailPage({ title, onBack }: { title: string, onBack: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const isSOP = title.startsWith('SOP: ');
  const isDoc = title.startsWith('DOC: ');
  const isPlan = title.startsWith('PLAN: ');
  
  const displayTitle = title.replace(/^(SOP|DOC|PLAN|BI|KNOW): /, '');
  
  // 智能判断应该展示哪种类型的页面
  const isNewsList = title === 'CRM动态';
  const isFAQList = title === '常见问题大全';
  const isKnowledgeList = title.startsWith('KNOW: ');

  const isReportList = title === 'BI报表中心';
  const isDocLibrary = title === 'DOC_LIBRARY' || title === '培训中心 - 资料库' || title.includes('资料库');
  const isPlanCenter = title === 'PLAN_CENTER' || title === '培训中心 - 培训计划' || title.includes('培训计划');
  const isDashboard = title.startsWith('BI: ') || (!isReportList && !isDocLibrary && !isPlanCenter && (title.includes('分析') || title.includes('看板') || title.includes('数据')));
  const isVideo = !isDocLibrary && !isPlanCenter && (title.includes('入门') || title.includes('演示') || title.includes('管理') || title.includes('视频') || title.includes('升级说明'));
  
  const actualDisplayTitle = isDocLibrary ? '资料库中心' : isPlanCenter ? '培训计划中心' : displayTitle;

  return (
    <div className={`rounded-2xl border shadow-sm overflow-hidden flex flex-col ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} min-h-[700px]`}>
      {/* Breadcrumb / Header */}
      <div className={`px-6 py-4 border-b flex items-center gap-4 shrink-0 relative z-20 ${isDark ? 'border-gray-700 bg-gray-900/50' : 'border-gray-100 bg-gray-50/50'}`}>
        <button 
          onClick={onBack}
          className={`px-3 py-1.5 -ml-2 rounded-lg transition-colors flex items-center gap-1.5 text-[13px] font-bold ${isDark ? 'hover:bg-gray-800 text-gray-300 hover:text-white' : 'hover:bg-gray-200/50 text-gray-600 hover:text-gray-900'}`}
        >
          <ArrowLeft className="w-4 h-4" /> 返回
        </button>
        <div className={`h-4 w-[1px] ${isDark ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
        <div className="flex items-center gap-2 text-[13px] font-medium">
          <span className={isDark ? 'text-gray-500' : 'text-gray-400'}>首页</span>
          <ChevronRight className={`w-3.5 h-3.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
          <span className={`font-bold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{actualDisplayTitle}</span>
        </div>
      </div>
      
      {/* Content Area */}
      {isSOP || isDoc ? (
        <div className="flex-1 overflow-hidden relative">
           <DocumentPreviewMockup title={title} isDark={isDark} />
        </div>
      ) : (
        <div className={`flex-1 p-8 sm:p-10 lg:p-12 ${isDark ? 'bg-gray-900/20' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto">
            {isNewsList ? (
               <NewsListMockup isDark={isDark} />
            ) : isFAQList ? (
               <FAQListMockup isDark={isDark} />
            ) : isKnowledgeList ? (
               <KnowledgeListMockup title={title} isDark={isDark} />
            ) : isReportList ? (
               <ReportListMockup isDark={isDark} />
            ) : isDocLibrary ? (
               <DocLibraryMockup isDark={isDark} />
            ) : isPlanCenter ? (
               <PlanCenterMockup isDark={isDark} />
            ) : isPlan ? (
               <PlanMockup title={title} isDark={isDark} />
            ) : isDashboard ? (
               <DashboardMockup title={title} isDark={isDark} />
            ) : isVideo ? (
               <VideoMockup title={title} isDark={isDark} />
            ) : (
               <ArticleMockup title={title} isDark={isDark} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
