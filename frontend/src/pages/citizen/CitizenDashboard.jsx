import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import API from '../../services/api';
import { fetchComplaints } from '../../redux/slices/complaintSlice';
import {
  Droplet,
  Zap,
  Construction,
  Trash2,
  Lightbulb,
  Waves,
  TrafficCone,
  PlusCircle,
  Megaphone,
  PhoneCall,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const deptIcons = {
  Water: { icon: Droplet, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  Electricity: { icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  Roads: { icon: Construction, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  Garbage: { icon: Trash2, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  'Street Lights': { icon: Lightbulb, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/20' },
  Drainage: { icon: Waves, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
  Traffic: { icon: TrafficCone, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20' },
};

const CitizenDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { items: complaints } = useSelector((state) => state.complaints);
  const dispatch = useDispatch();

  const [departments, setDepartments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    dispatch(fetchComplaints());

    const fetchPortalData = async () => {
      try {
        const [dRes, aRes] = await Promise.all([
          API.get('/departments'),
          API.get('/announcements'),
        ]);
        if (dRes.data?.departments) setDepartments(dRes.data.departments);
        if (aRes.data?.announcements) setAnnouncements(aRes.data.announcements);
      } catch (e) {
        console.error(e);
      }
    };
    fetchPortalData();
  }, [dispatch]);

  const activeCount = complaints.filter((c) => c.status === 'Pending' || c.status === 'Working' || c.status === 'Accepted').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved' || c.status === 'Closed').length;

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 lg:p-8 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-500/30">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>Citizen Portal Dashboard</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-100">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-xs lg:text-sm text-slate-400">
            Ward PIN: <strong className="text-slate-200">{user?.pinCode || '400001'}</strong> • City: <strong className="text-slate-200">{user?.city}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/create-complaint"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white font-bold text-xs shadow-xl shadow-brand-500/25 transition-all flex items-center gap-2 hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            <span>File New Complaint</span>
          </Link>

          <Link
            to="/my-complaints"
            className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
          >
            Track Complaints ({complaints.length})
          </Link>
        </div>
      </div>

      {/* KPI Stats Quick Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Grievances</p>
            <p className="text-2xl font-black text-slate-100">{activeCount}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Resolved & Closed</p>
            <p className="text-2xl font-black text-slate-100">{resolvedCount}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Notices</p>
            <p className="text-2xl font-black text-slate-100">{announcements.length}</p>
          </div>
        </div>
      </div>

      {/* Department Cards Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-100">Municipal Departments</h2>
            <p className="text-xs text-slate-400">Select a department to view emergency contacts & file direct issues</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.map((dept) => {
            const config = deptIcons[dept.name] || { icon: Droplet, color: 'text-brand-400', bg: 'bg-brand-500/10' };
            const IconComp = config.icon;

            return (
              <div key={dept._id} className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${config.bg} ${config.color} flex items-center justify-center border`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {dept.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-base text-slate-100 mb-1">{dept.name}</h3>
                    <p className="text-xs text-slate-300 line-clamp-2">{dept.description}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-medium">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{dept.activeMaintenance || 'Operational'}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Link
                      to={`/department/${dept.name.toLowerCase()}`}
                      className="flex-1 py-2 text-center rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                    >
                      View Info
                    </Link>

                    <Link
                      to={`/create-complaint?dept=${dept.name}`}
                      className="px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition-colors"
                    >
                      File Issue
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Announcements & Emergency Contacts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* City Portal Announcements */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-brand-400" />
              <h3 className="font-extrabold text-base text-slate-100">Live Maintenance & Notices</h3>
            </div>
            <Link to="/portal" className="text-xs font-semibold text-brand-400 hover:text-brand-300">
              View All
            </Link>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {announcements.map((ann) => (
              <div key={ann._id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-brand-400 uppercase">{ann.department} Dept</span>
                  <span className="text-slate-500">{new Date(ann.createdAt).toLocaleDateString()}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-100">{ann.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Helplines */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <PhoneCall className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-base text-slate-100">Emergency & Disaster Helplines</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-200">Disaster Management & Control Room</p>
                <p className="text-[11px] text-slate-400">Flood, Cyclone & Collapse Control</p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-extrabold font-mono border border-emerald-500/30">
                108
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-200">Municipal Water & Pipeline Leak Helpline</p>
                <p className="text-[11px] text-slate-400">24/7 Ward Water Emergency</p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 font-extrabold font-mono border border-cyan-500/30">
                1800-222-9283
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-200">Electricity & Transformer Faults</p>
                <p className="text-[11px] text-slate-400">Power Outage Control Room</p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-extrabold font-mono border border-amber-500/30">
                1800-111-3532
              </span>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
};

export default CitizenDashboard;
