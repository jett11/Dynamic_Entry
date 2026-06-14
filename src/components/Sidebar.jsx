import React from 'react';
import { useTemplates } from '../context/TemplateContext';
import { LayoutDashboard, Settings, Layers } from 'lucide-react';

export default function Sidebar() {
  const { activeView, setActiveView } = useTemplates();

  const navItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'Configuration', label: 'Configuration Workspace', icon: Settings },
    { id: 'AllTemplates', label: 'All Templates', icon: Layers },
  ];

  return (
    <div
      style={{ background: 'linear-gradient(145deg, #0F8A7B 0%, #1098C1 100%)' }}
      className="w-64 text-white h-screen flex flex-col shadow-lg relative z-20 flex-shrink-0"
    >
      <div className="p-6 flex items-center space-x-3">
        <div className="p-2 bg-white/20 rounded-lg shadow-sm">
          <Layers size={24} className="text-white" />
        </div>
        <h1 className="text-white font-bold text-xl tracking-wide">Templates</h1>
      </div>
      <nav className="flex-1 px-3 space-y-1 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              style={isActive ? { background: 'rgba(255,255,255,0.18)', borderLeftColor: '#7CC8C8' } : {}}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all border-l-4 ${
                isActive
                  ? 'border-l-4 font-medium'
                  : 'border-transparent border-l-4 hover:bg-white/10'
              }`}
            >
              <Icon size={20} className="text-white flex-shrink-0" />
              <span className={`text-sm whitespace-nowrap flex-1 text-left ${isActive ? 'text-white' : 'text-white/[0.72]'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
