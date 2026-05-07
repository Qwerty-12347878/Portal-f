import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  FolderKanban,
  Package,
  Users,
  Truck,
  Settings,
  X
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen, collapsed, setCollapsed }) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Materials', path: '/materials', icon: Package },
    { name: 'Labour', path: '/labour', icon: Users },
    { name: 'Machinery', path: '/machinery', icon: Truck },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
          role="presentation"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 bg-gradient-to-b from-gray-50 to-gray-100 shadow-xl z-50
          transition-all duration-300 overflow-hidden

          ${collapsed ? 'w-20' : 'w-64'}

          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          {!collapsed && (
            <h1 className="font-bold text-lg text-gray-900">Portal</h1>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1 rounded-md text-gray-500 hover:bg-gray-200 active:bg-gray-300 transition-colors"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-2 space-y-1 h-[calc(100vh-80px)] overflow-y-auto">
          {navItems.map(item => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group
                  ${active
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-white active:bg-gray-200'
                  }
                `}
                aria-current={active ? 'page' : undefined}
              >
                <item.icon
                  size={22}
                  className={`flex-shrink-0 ${
                    active
                      ? 'text-white'
                      : 'text-gray-500 group-hover:text-gray-700'
                  }`}
                />
                {!collapsed && (
                  <span className="font-medium text-sm">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Button (Desktop only) */}
        <div className="hidden lg:flex absolute bottom-4 left-0 right-0 px-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full p-2 text-gray-600 hover:bg-white rounded-lg transition-colors text-xs text-center"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>
      </aside>
    </>
  );
}
