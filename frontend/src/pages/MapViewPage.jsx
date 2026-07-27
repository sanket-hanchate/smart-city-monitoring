import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchComplaints } from '../redux/slices/complaintSlice';
import LeafletMap from '../components/maps/LeafletMap';
import { MapPin, Filter, Layers } from 'lucide-react';

const MapViewPage = () => {
  const { items: complaints, loading } = useSelector((state) => state.complaints);
  const dispatch = useDispatch();

  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  const filteredComplaints = complaints.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesDept = deptFilter === 'All' || c.department === deptFilter;
    return matchesStatus && matchesDept;
  });

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-brand-400" />
            <span>Smart City Interactive Complaint Map</span>
          </h1>
          <p className="text-xs text-slate-400">Live spatial map plotting civic issues, work locations & resolved markers</p>
        </div>
      </div>

      {/* Map Control Filters */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center gap-4">
        
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-300">Filter by Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-100 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending (Amber)</option>
            <option value="Accepted">Accepted (Blue)</option>
            <option value="Working">In Progress (Purple)</option>
            <option value="Resolved">Resolved (Emerald)</option>
            <option value="Closed">Closed (Cyan)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-300">Filter by Department:</label>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-100 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Departments</option>
            <option value="Water">Water</option>
            <option value="Electricity">Electricity</option>
            <option value="Roads">Roads</option>
            <option value="Garbage">Garbage</option>
            <option value="Street Lights">Street Lights</option>
            <option value="Drainage">Drainage</option>
            <option value="Traffic">Traffic</option>
          </select>
        </div>

        <div className="ml-auto text-xs text-slate-400 font-semibold">
          Showing <strong className="text-slate-100">{filteredComplaints.length}</strong> markers on map
        </div>

      </div>

      {/* Leaflet Map Component */}
      <LeafletMap complaints={filteredComplaints} height="650px" zoom={12} />

    </div>
  );
};

export default MapViewPage;
