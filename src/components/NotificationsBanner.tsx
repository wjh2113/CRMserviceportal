import { Bell } from 'lucide-react';
import { notifications } from '../data';

export default function NotificationsBanner() {
  return (
    <div className="w-full mb-6">
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 p-5 flex flex-col md:flex-row md:items-center overflow-x-auto whitespace-nowrap">
        
        <div className="flex items-center gap-2 pr-8 md:border-r border-gray-100 shrink-0 mb-4 md:mb-0">
          <Bell className="w-5 h-5 text-orange-500" />
          <span className="font-bold text-gray-800 tracking-wide text-sm">重要通知</span>
        </div>
        
        <div className="flex items-center gap-8 md:pl-8 flex-1">
          {notifications.map(n => (
            <div key={n.id} className="flex items-center gap-3 cursor-pointer group shrink-0">
              <span className={`px-2.5 py-1 rounded text-xs font-bold ${n.color}`}>
                {n.tag}
              </span>
              <span className="text-sm text-gray-700 font-medium group-hover:text-blue-600 transition-colors">
                {n.title}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
