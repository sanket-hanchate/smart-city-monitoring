import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import {
  Sun,
  CloudRain,
  Wind,
  Droplet,
  Zap,
  Trash2,
  TrafficCone,
  Construction,
  Waves,
  Lightbulb,
  ShieldAlert,
  Megaphone,
  Activity,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const departmentIcons = {
  Water: Droplet,
  Electricity: Zap,
  Roads: Construction,
  Garbage: Trash2,
  'Street Lights': Lightbulb,
  Drainage: Waves,
  Traffic: TrafficCone,
};

const PublicPortal = () => {
  const [cityInfo, setCityInfo] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [infoRes, annRes, deptRes] = await Promise.all([
          API.get('/public/city-info'),
          API.get('/announcements'),
          API.get('/departments'),
        ]);

        if (infoRes.data?.cityInfo) setCityInfo(infoRes.data.cityInfo);
        if (annRes.data?.announcements) setAnnouncements(annRes.data.announcements);
        if (deptRes.data?.departments) setDepartments(deptRes.data.departments);
      } catch (error) {
        console.error('Failed to load public portal data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-400">Loading Smart City Live Telemetry...</p>
        </div>
      </div>
    );
  }

  const w = cityInfo?.weather || {};
  const aqi = cityInfo?.airQuality || {};
  const water = cityInfo?.waterStorage || {};
  const power = cityInfo?.electricityStatus || {};
  const garbage = cityInfo?.garbageCollection || {};
  const traffic = cityInfo?.traffic || {};

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-950 to-slate-900 p-6 lg:p-10 border border-brand-500/30 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-500/30">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Smart City Municipal Live Portal</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300">
            Transparent Governance & Real-Time Citizen Services
          </h1>
          <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
            Monitor real-time weather telemetry, utility reserves, emergency alerts, ongoing infrastructure works, and track civic complaint resolutions across all municipal wards.
          </p>
          
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/create-complaint"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition-all hover:scale-105 flex items-center gap-2"
            >
              <span>File Civic Complaint</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/map"
              className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <span>View City Map</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Live Telemetry Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-400" />
            <span>Public Telemetry & Utility Status</span>
          </h2>
          <span className="text-xs font-semibold text-slate-400">Live Auto-Synced</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1: Weather */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weather & Temp</span>
              <Sun className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-slate-100">{w.temperature || 29}°C</span>
              <span className="text-xs font-semibold text-slate-300">{w.condition || 'Clear Sky'}</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span className="flex items-center gap-1">
                <Droplet className="w-3.5 h-3.5 text-blue-400" /> Humidity: {w.humidity || 60}%
              </span>
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-slate-400" /> Wind: {w.windSpeed || '12 km/h'}
              </span>
            </div>
          </div>

          {/* Card 2: Air Quality Index (AQI) */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Air Quality Index</span>
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-emerald-400">{aqi.aqi || 68}</span>
              <span className="text-xs font-semibold text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/20">
                {aqi.status || 'Good'}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>PM2.5: {aqi.pm25 || 18} µg/m³</span>
              <span>PM10: {aqi.pm10 || 42} µg/m³</span>
            </div>
          </div>

          {/* Card 3: Water Storage Level */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Water Storage Level</span>
              <Droplet className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-cyan-400">{water.capacityPercentage || 88}%</span>
              <span className="text-xs font-semibold text-cyan-300">{water.status || 'Sufficient'}</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-cyan-400 h-full rounded-full"
                style={{ width: `${water.capacityPercentage || 88}%` }}
              ></div>
            </div>
          </div>

          {/* Card 4: Electricity Grid */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Electricity Power Grid</span>
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-sm font-extrabold text-slate-100">{power.gridStatus || 'Operational (99.8% Uptime)'}</p>
            <p className="text-xs text-slate-400">Outages: {power.activeOutages || 0} active maintenance</p>
          </div>

          {/* Card 5: Garbage Schedule */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Garbage Pickup</span>
              <Trash2 className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-sm font-extrabold text-slate-100">{garbage.scheduleToday || 'On Schedule'}</p>
            <p className="text-xs text-slate-400">Trucks active: {garbage.trucksActive || 46} | Completion: {garbage.completionRate || 85}%</p>
          </div>

          {/* Card 6: Traffic Updates */}
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Traffic & Corridors</span>
              <TrafficCone className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-sm font-extrabold text-slate-100">{traffic.status || 'Normal Flow'}</p>
            <p className="text-xs text-slate-400 line-clamp-1">{traffic.congestedRoutes?.[0] || 'No heavy delays reported'}</p>
          </div>

        </div>
      </section>

      {/* Public Announcements & Emergency Alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Public Notices */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Megaphone className="w-5 h-5 text-brand-400" />
            <h3 className="font-extrabold text-base text-slate-100">Official City Announcements</h3>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {announcements.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-4">No active public announcements.</p>
            ) : (
              announcements.map((ann) => (
                <div key={ann._id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-bold text-[10px] uppercase">
                      {ann.department} Dept
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(ann.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100">{ann.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{ann.content}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Departments Quick Catalog */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <ShieldAlert className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-base text-slate-100">Municipal Departments</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {departments.map((dept) => {
              const IconComp = departmentIcons[dept.name] || Droplet;
              return (
                <Link
                  key={dept._id}
                  to={`/department/${dept.name.toLowerCase()}`}
                  className="p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-brand-500/40 transition-all flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-white">{dept.name}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{dept.emergencyContact}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </section>

    </div>
  );
};

export default PublicPortal;
