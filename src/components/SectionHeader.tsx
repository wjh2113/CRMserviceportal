import React from 'react';
import { useTheme } from '../ThemeContext';

export default function SectionHeader({ title, action }: { title: React.ReactNode, action?: React.ReactNode }) {
  const { theme } = useTheme();
  const isBlue = theme === 'blue' || theme === 'blue-full';
  const isDark = theme === 'dark';

  if (isBlue) {
    return (
      <div className="flex items-center justify-between mb-4 pl-3 border-l-4 border-blue-600 py-0.5">
        <h2 className="text-xl font-bold text-gray-900 leading-none">{title}</h2>
        {action && (
          <div className="text-[12px] font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer flex items-center transition-colors">
            {action}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className={`text-lg font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{title}</h2>
      {action && (
        <div className={`text-[12px] font-medium ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} hover:underline cursor-pointer flex items-center transition-colors`}>
          {action}
        </div>
      )}
    </div>
  );
}
