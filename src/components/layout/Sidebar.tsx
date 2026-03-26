import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { 
  LayoutDashboard, 
  FolderKanban, 
  MessageSquare, 
  Calendar, 
  FileText, 
  Users, 
  Settings, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  role: 'admin' | 'client';
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const adminLinks = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Projects', path: '/admin/projects', icon: FolderKanban },
    { name: 'Clients', path: '/admin/clients', icon: Users },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Bookings', path: '/admin/bookings', icon: Calendar },
    { name: 'Proposals', path: '/admin/proposals', icon: FileText },
  ];

  const clientLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Requests', path: '/dashboard/requests', icon: FolderKanban },
    { name: 'Messages', path: '/dashboard/messages', icon: MessageSquare },
    { name: 'Proposals', path: '/dashboard/proposals', icon: FileText },
    { name: 'Bookings', path: '/dashboard/bookings', icon: Calendar },
  ];

  const links = role === 'admin' ? adminLinks : clientLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 h-screen sticky top-0 pt-24 pb-10 flex flex-col">
      <div className="flex-grow px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                isActive 
                  ? 'bg-[#4DA6FF]/10 text-[#4DA6FF]' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-[#1E2A38]'
              )}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="px-4 space-y-2">
        <Link
          to="/settings"
          className="flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-[#1E2A38] transition-all"
        >
          <Settings size={20} />
          <span>Settings</span>
        </Link>
        <button
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50/50 transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
