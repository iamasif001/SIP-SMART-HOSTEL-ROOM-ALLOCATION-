import { Building2, Home, Users, BedDouble, ClipboardList, CreditCard, MessageSquare, Bell, BarChart3, LogOut, ChevronRight, Building } from 'lucide-react';
import { useApp } from '../store/AppContext';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  roles: string[];
}

const navItems: NavItem[] = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: <Home size={18} />, roles: ['admin'] },
  { id: 'hostel-management', label: 'Hostels', icon: <Building2 size={18} />, roles: ['admin'] },
  { id: 'room-management', label: 'Rooms', icon: <BedDouble size={18} />, roles: ['admin'] },
  { id: 'student-management', label: 'Students', icon: <Users size={18} />, roles: ['admin'] },
  { id: 'allocation-management', label: 'Room Allocation', icon: <ClipboardList size={18} />, roles: ['admin', 'warden'] },
  { id: 'payment-management', label: 'Payments', icon: <CreditCard size={18} />, roles: ['admin'] },
  { id: 'complaint-management', label: 'Complaints', icon: <MessageSquare size={18} />, roles: ['admin', 'warden'] },
  { id: 'notice-management', label: 'Notices', icon: <Bell size={18} />, roles: ['admin'] },
  { id: 'reports', label: 'Reports', icon: <BarChart3 size={18} />, roles: ['admin'] },
  { id: 'warden-dashboard', label: 'Dashboard', icon: <Home size={18} />, roles: ['warden'] },
  { id: 'student-dashboard', label: 'Dashboard', icon: <Home size={18} />, roles: ['student'] },
  { id: 'student-profile', label: 'My Profile', icon: <Users size={18} />, roles: ['student'] },
  { id: 'student-allocation', label: 'My Room', icon: <BedDouble size={18} />, roles: ['student'] },
  { id: 'student-complaints', label: 'Complaints', icon: <MessageSquare size={18} />, roles: ['student'] },
  { id: 'student-payments', label: 'Payments', icon: <CreditCard size={18} />, roles: ['student'] },
  { id: 'student-notices', label: 'Notices', icon: <Bell size={18} />, roles: ['student'] },
];

export default function Sidebar() {
  const { state, navigate, logout } = useApp();
  const role = state.currentUser?.role ?? '';

  const visible = navItems.filter(n => n.roles.includes(role));

  const roleLabels = { admin: 'Administrator', warden: 'Hostel Warden', student: 'Student' };
  const roleColors = { admin: 'bg-blue-600', warden: 'bg-indigo-600', student: 'bg-emerald-600' };

  return (
    <div className="w-64 bg-[#0f172a] text-white flex flex-col h-screen fixed left-0 top-0 z-30 shadow-2xl">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center">
            <Building size={20} />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight">Smart Hostel</p>
            <p className="text-xs text-white/50 leading-tight">Room Allocation</p>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 ${roleColors[role as keyof typeof roleColors] ?? 'bg-gray-600'} rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0`}>
            {state.currentUser?.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{state.currentUser?.name}</p>
            <p className="text-xs text-white/50">{roleLabels[role as keyof typeof roleLabels]}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        {visible.map(item => {
          const isActive = state.currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium group ${isActive ? 'bg-blue-600 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
            >
              <span className={isActive ? 'text-white' : 'text-white/50 group-hover:text-white'}>{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && <ChevronRight size={14} className="opacity-70" />}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <button onClick={logout} className="sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-red-500/20 group">
          <LogOut size={18} className="text-white/40 group-hover:text-red-400" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
