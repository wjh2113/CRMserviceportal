import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import { Palette, Download, LayoutTemplate, FileSpreadsheet, FileCode, FileText, Loader2, Check, ChevronDown, Sparkles } from 'lucide-react';

export default function ThemeControls({ version = 'v1', setVersion }: { version?: 'v1'|'v2'|'v3', setVersion?: (v: 'v1'|'v2'|'v3') => void }) {
  const { theme, setTheme } = useTheme();
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  
  // Dropdown states for Version, Theme, and Downloads
  const [isVersionOpen, setIsVersionOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);

  const versionRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const downloadRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (versionRef.current && !versionRef.current.contains(target)) {
        setIsVersionOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(target)) {
        setIsThemeOpen(false);
      }
      if (downloadRef.current && !downloadRef.current.contains(target)) {
        setIsDownloadOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadSuccess(false);

    try {
      // 1. 优先尝试获取 viteSingleFile 打包的完整单文件 HTML Bundle（包含完整 React 脚本与交互）
      const response = await fetch(`/export.txt?_t=${Date.now()}`, {
        cache: 'no-cache',
        headers: { 'Cache-Control': 'no-cache' }
      });

      if (response.ok) {
        const text = await response.text();
        if (text && text.trim().length > 1000) {
          const blob = new Blob([text], { type: 'text/html;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'crm-service-portal-latest.html';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          setDownloadSuccess(true);
          setTimeout(() => setDownloadSuccess(false), 2000);
          setDownloading(false);
          return;
        }
      }
    } catch (e) {
      console.warn("Fetch full build bundle failed, using fallback DOM snapshot", e);
    }

    try {
      // 2. 降级模式：克隆当前实时 DOM 快照
      const docClone = document.documentElement.cloneNode(true) as HTMLElement;
      
      // 移除页面右上角的悬浮切换工具栏组件
      const controls = docClone.querySelector('#theme-controls');
      if (controls) controls.remove();

      // 移除打开的下拉菜单层
      const dropdowns = docClone.querySelectorAll('.animate-in');
      dropdowns.forEach(el => el.remove());

      const htmlString = "<!DOCTYPE html>\n" + docClone.outerHTML;
      const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = 'crm-service-portal-latest.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      URL.revokeObjectURL(url);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 2000);
    } catch (err) {
      console.error("Export HTML error", err);
    } finally {
      setDownloading(false);
    }
  };

  const themeLabels: Record<string, { label: string; dot: string; desc: string }> = {
    modern: { label: '现代极简', dot: 'bg-indigo-500', desc: '清爽通透默认色调' },
    blue: { label: '经典商务', dot: 'bg-blue-600', desc: '顶栏深蓝渐变' },
    'blue-full': { label: '沉浸商务', dot: 'bg-sky-500', desc: '全蓝沉浸式企业色' },
    dark: { label: '暗黑模式', dot: 'bg-zinc-800', desc: '护眼高对比深色' }
  };

  const versionLabels: Record<string, { label: string; tag: string; desc: string }> = {
    v1: { label: 'V1 基础版', tag: '经典', desc: '四列对称基础布局' },
    v2: { label: 'V2 工作台版', tag: '工作台', desc: '待办看板与对称架构' },
    v3: { label: 'V3 SharePoint版', tag: '推荐', desc: '知识中心直达SharePoint PDF' }
  };

  return (
    <div 
      id="theme-controls" 
      className="fixed top-3 right-4 z-50 flex items-center gap-1 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-md hover:shadow-lg border border-gray-200/80 dark:border-gray-700/80 rounded-full p-1 transition-all text-xs"
    >
      {/* 1. Version Switcher Dropdown Button */}
      {setVersion && (
        <div className="relative" ref={versionRef}>
          <button
            onClick={() => {
              setIsVersionOpen(!isVersionOpen);
              setIsThemeOpen(false);
              setIsDownloadOpen(false);
            }}
            className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
              isVersionOpen 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/80'
            }`}
            title={`当前架构: ${version.toUpperCase()} (点击切换版本)`}
          >
            <LayoutTemplate className="w-4 h-4" />
          </button>

          {isVersionOpen && (
            <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200/80 dark:border-gray-700/80 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1 text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700/50">
                架构版本选择
              </div>
              {(['v1', 'v2', 'v3'] as const).map((vKey) => {
                const isSelected = version === vKey;
                const info = versionLabels[vKey];
                return (
                  <button
                    key={vKey}
                    onClick={() => {
                      setVersion(vKey);
                      setIsVersionOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors ${
                      isSelected 
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold' 
                        : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span>{info.label}</span>
                        {vKey === 'v3' && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-medium">NEW</span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-normal">{info.desc}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 2. Theme / Style Switcher Dropdown Button */}
      <div className="relative" ref={themeRef}>
        <button
          onClick={() => {
            setIsThemeOpen(!isThemeOpen);
            setIsVersionOpen(false);
            setIsDownloadOpen(false);
          }}
          className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
            isThemeOpen 
              ? 'bg-indigo-600 text-white shadow-sm' 
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/80'
          }`}
          title={`主题风格: ${themeLabels[theme]?.label || '选择风格'} (点击切换)`}
        >
          <Palette className="w-4 h-4" />
        </button>

        {isThemeOpen && (
          <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200/80 dark:border-gray-700/80 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-3 py-1 text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700/50">
              视觉主题切换
            </div>
            {Object.entries(themeLabels).map(([tKey, info]) => {
              const isSelected = theme === tKey;
              return (
                <button
                  key={tKey}
                  onClick={() => {
                    setTheme(tKey as any);
                    setIsThemeOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors ${
                    isSelected 
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold' 
                      : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${info.dot} ring-2 ring-white dark:ring-gray-800 shrink-0`}></span>
                    <span className="text-xs">{info.label}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-4 w-px bg-gray-200 dark:bg-gray-700 mx-0.5"></div>

      {/* 3. Download Center Dropdown Button */}
      <div className="relative" ref={downloadRef}>
        <button
          onClick={() => {
            setIsDownloadOpen(!isDownloadOpen);
            setIsVersionOpen(false);
            setIsThemeOpen(false);
          }}
          className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
            isDownloadOpen
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
          }`}
          title="下载中心 (导出 HTML / Excel / 方案MD)"
        >
          <Download className="w-4 h-4" />
        </button>

        {isDownloadOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200/80 dark:border-gray-700/80 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-3 py-1.5 text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700/50">
              数据与应用离线导出
            </div>

            {/* Excel Template Download */}
            <a
              href="/CRM_Data_Collection_Template.xlsx"
              download="CRM_Data_Collection_Template.xlsx"
              onClick={() => setIsDownloadOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-950/40 hover:text-green-700 dark:hover:text-green-400 transition-colors"
            >
              <div className="p-1.5 rounded-lg bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 shrink-0">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-800 dark:text-gray-100">Excel 数据模板</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-normal">.xlsx 全业务 6 大结构化表</span>
              </div>
            </a>

            {/* Markdown Plan Download */}
            <a
              href="/CRM_Portal_V3_Plan.md"
              download="CRM_Portal_V3_Plan.md"
              onClick={() => setIsDownloadOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors"
            >
              <div className="p-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-800 dark:text-gray-100">V3 方案设计说明</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-normal">.md 全架构与业务数据源</span>
              </div>
            </a>

            <div className="my-1 border-t border-gray-100 dark:border-gray-700/50"></div>

            {/* Standalone HTML Singlefile Download */}
            <button
              onClick={() => {
                handleDownload();
                setIsDownloadOpen(false);
              }}
              disabled={downloading}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors text-left ${
                downloadSuccess
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                  : downloading
                    ? 'text-gray-400 cursor-wait'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 shrink-0">
                {downloading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                ) : downloadSuccess ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <FileCode className="w-4 h-4" />
                )}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    {downloading ? '全量打包中...' : downloadSuccess ? '已成功导出' : '离线单文件 HTML'}
                  </span>
                  <span className="text-[9px] px-1 py-0.2 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300 font-medium">最新</span>
                </div>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-normal">双击直接离线打开运行</span>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

