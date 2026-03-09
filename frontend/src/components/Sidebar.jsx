import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, CheckCircle, Activity, ShieldCheck, Users } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/msme-form', label: 'Application', icon: FileText },
    { path: '/psychometric', label: 'Psychometric Test', icon: CheckCircle },
    { path: '/credit-score', label: 'Credit Score', icon: Activity },
    { path: '/loan-decision', label: 'Loan Decision', icon: ShieldCheck },
    { path: '/admin', label: 'Admin Panel', icon: Users },
  ];

  return (
    <aside className="w-64 bg-surface border-r border-color-border hidden md:flex flex-col flex-shrink-0" style={{ minHeight: 'calc(100vh - 73px)' }}>
      <div className="p-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm font-medium ${
                  isActive 
                    ? 'bg-primary text-surface' 
                    : 'text-muted hover:bg-background hover:text-text'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
