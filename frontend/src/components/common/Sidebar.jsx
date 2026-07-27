import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  LayoutDashboard,
  PlusCircle,
  ListFilter,
  MapPin,
  Sparkles,
  ShieldCheck,
  BarChart3,
  Users,
  Building2,
  Megaphone,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useSelector((state) => state.auth);

  const citizenLinks = [
    { label: 'Public Portal', icon: Sparkles, path: '/portal' },
    { label: 'Citizen Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'File New Complaint', icon: PlusCircle, path: '/create-complaint' },
    { label: 'My Complaints', icon: ListFilter, path: '/my-complaints' },
    { label: 'City Complaint Map', icon: MapPin, path: '/map' },
  ];

  const supervisorLinks = [
    { label: 'Public Portal', icon: Sparkles, path: '/portal' },
    { label: 'Supervisor Dashboard', icon: ShieldCheck, path: '/supervisor' },
    { label: 'City Complaint Map', icon: MapPin, path: '/map' },
  ];

  const officerLinks = [
    { label: 'Public Portal', icon: Sparkles, path: '/portal' },
    { label: 'Officer Dashboard', icon: BarChart3, path: '/officer' },
    { label: 'Supervisor Management', icon: Users, path: '/officer/supervisors' },
    { label: 'City Complaint Map', icon: MapPin, path: '/map' },
  ];

  const getLinks = () => {
    switch (user?.role) {
      case 'Supervisor':
        return supervisorLinks;
      case 'Officer':
      case 'Admin':
        return officerLinks;
      default:
        return citizenLinks;
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 glass-panel border-r border-slate-800 p-4 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600/30 text-brand-400 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="font-bold text-sm text-slate-200">PORTAL NAVIGATION</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info Capsule */}
        {user && (
          <div className="p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
            <p className="text-xs text-slate-400 font-medium">Logged in as</p>
            <p className="text-xs font-bold text-slate-200 truncate">{user.name}</p>
            <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30 rounded">
              Role: {user.role} {user.department ? `(${user.department})` : ''}
            </span>
          </div>
        )}

        {/* Links Navigation */}
        <nav className="space-y-1">
          {getLinks().map((link, idx) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={idx}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600 to-blue-600 text-white shadow-lg shadow-brand-500/25'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Emergency Help Banner */}
        <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/60 text-center">
          <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1">
            24/7 Smart Helpline
          </p>
          <p className="text-xs font-extrabold text-slate-200">1800-111-2026</p>
          <p className="text-[10px] text-slate-400 mt-1">Disaster & Municipal Emergencies</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
