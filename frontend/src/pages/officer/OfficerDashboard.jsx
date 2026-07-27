import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  BarChart3,
  Users,
  MessageSquare,
  Download,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Wrench,
  AlertTriangle,
  Building2,
  Phone,
  Trash2,
  Edit,
  Power
} from 'lucide-react';
import toast from 'react-hot-toast';

const COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#10b981', '#06b6d4', '#f43f5e'];

const OfficerDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [supervisors, setSupervisors] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters
  const [supSearch, setSupSearch] = useState('');
  const [supDeptFilter, setSupDeptFilter] = useState('All');

  useEffect(() => {
    fetchOfficerData();
  }, []);

  const fetchOfficerData = async () => {
    try {
      const [analyticsRes, supRes, cmpRes] = await Promise.all([
        API.get('/officer/analytics'),
        API.get('/officer/supervisors'),
        API.get('/complaints'),
      ]);

      if (analyticsRes.data) setAnalytics(analyticsRes.data);
      if (supRes.data?.supervisors) setSupervisors(supRes.data.supervisors);
      if (cmpRes.data?.complaints) setComplaints(cmpRes.data.complaints);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (complaints.length === 0) return;
    const headers = ['Complaint ID', 'Department', 'Type', 'Status', 'PIN Code', 'Created Date'];
    const rows = complaints.map((c) => [
      c.complaintId,
      c.department,
      `"${c.complaintType}"`,
      c.status,
      c.location?.pinCode,
      new Date(c.createdAt).toLocaleDateString(),
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SmartCity_Complaints_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('CSV Report exported successfully');
  };

  const handleToggleSupervisorActive = async (id) => {
    try {
      const res = await API.patch(`/officer/supervisors/${id}/toggle-active`);
      toast.success(res.data.message);
      fetchOfficerData();
    } catch (err) {
      toast.error('Failed to toggle active status');
    }
  };

  const handleDeleteSupervisor = async (id) => {
    if (!window.confirm('Are you sure you want to delete this supervisor?')) return;
    try {
      await API.delete(`/officer/supervisors/${id}`);
      toast.success('Supervisor deleted successfully');
      fetchOfficerData();
    } catch (err) {
      toast.error('Failed to delete supervisor');
    }
  };

  const stats = analytics?.stats || {};
  const deptData = analytics?.departmentStats || [];
  const monthlyData = analytics?.monthlyStats || [];

  const statusPieData = [
    { name: 'Pending', value: stats.pending || 0 },
    { name: 'Working', value: (stats.accepted || 0) + (stats.working || 0) },
    { name: 'Resolved', value: stats.resolved || 0 },
    { name: 'Closed', value: stats.closed || 0 },
  ].filter((d) => d.value > 0);

  const filteredSupervisors = supervisors.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(supSearch.toLowerCase()) ||
      s.email.toLowerCase().includes(supSearch.toLowerCase()) ||
      s.pinCode.toLowerCase().includes(supSearch.toLowerCase());

    const matchesDept = supDeptFilter === 'All' || s.department === supDeptFilter;

    return matchesSearch && matchesDept;
  });

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Chief Officer Command Analytics</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100 mt-1">Smart City Administrative Dashboard</h1>
          <p className="text-xs text-slate-400">Department performance, supervisor allocation & grievance resolution metrics</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 text-brand-400" />
            <span>Export CSV Report</span>
          </button>

          <Link
            to="/officer/supervisors"
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-purple-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Supervisors</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <p className="text-[11px] text-slate-400 font-medium">Total Complaints</p>
          <p className="text-2xl font-black text-slate-100">{stats.total || 0}</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <p className="text-[11px] text-amber-400 font-medium">Pending</p>
          <p className="text-2xl font-black text-amber-400">{stats.pending || 0}</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <p className="text-[11px] text-purple-400 font-medium">In Progress</p>
          <p className="text-2xl font-black text-purple-400">{(stats.accepted || 0) + (stats.working || 0)}</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <p className="text-[11px] text-emerald-400 font-medium">Resolved</p>
          <p className="text-2xl font-black text-emerald-400">{stats.resolved || 0}</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <p className="text-[11px] text-cyan-400 font-medium">Closed</p>
          <p className="text-2xl font-black text-cyan-400">{stats.closed || 0}</p>
        </div>
      </div>

      {/* Recharts Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Department Breakdown Bar Chart */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="font-extrabold text-sm text-slate-100">Department-wise Complaints</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <XAxis dataKey="department" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="font-extrabold text-sm text-slate-100">Status Workflow Breakdown</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {statusPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Monthly Trend Area Chart */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-100">Monthly Complaint Velocity Trend</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="complaints" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Supervisor Management Table with WhatsApp Click-to-Chat */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-extrabold text-base text-slate-100">Department Supervisors Directory</h3>
            <p className="text-xs text-slate-400">Direct WhatsApp Click-to-Chat integration for complaint dispatch</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={supSearch}
                onChange={(e) => setSupSearch(e.target.value)}
                placeholder="Search supervisor or PIN..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3 px-4">Supervisor Name</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">PIN Code</th>
                <th className="py-3 px-4">Contact Phone</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions / WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredSupervisors.map((s) => {
                const waNumber = (s.whatsapp || s.phone || '').replace(/[^0-9]/g, '');
                const waMessage = encodeURIComponent(
                  `Hello ${s.name},\n\nA new civic complaint has been assigned to your department (${s.department}) in PIN ${s.pinCode}.\nPlease inspect and resolve it as soon as possible.`
                );
                const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

                return (
                  <tr key={s._id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-200">
                      <div>
                        <p>{s.name}</p>
                        <span className="text-[10px] font-normal text-slate-400">{s.email}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-brand-400">{s.department}</td>
                    <td className="py-3 px-4 font-mono font-bold text-amber-300">{s.pinCode}</td>
                    <td className="py-3 px-4 text-slate-300">{s.phone}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${s.isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {s.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* WhatsApp Click-to-Chat Icon Button */}
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/20"
                          title="Open WhatsApp Click-to-Chat with prefilled message"
                        >
                          <MessageSquare className="w-3.5 h-3.5 fill-white" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => handleToggleSupervisorActive(s._id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="Toggle Active/Deactivate"
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleDeleteSupervisor(s._id)}
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300"
                          title="Delete Supervisor"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default OfficerDashboard;
