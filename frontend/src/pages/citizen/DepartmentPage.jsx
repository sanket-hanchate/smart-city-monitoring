import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../../services/api';
import { Building2, PhoneCall, AlertTriangle, PlusCircle, ArrowLeft, ShieldCheck } from 'lucide-react';

const DepartmentPage = () => {
  const { name } = useParams();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const res = await API.get(`/departments/${name}`);
        if (res.data?.department) setDepartment(res.data.department);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchDepartment();
  }, [name]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="p-8 max-w-xl mx-auto text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-100">Department Not Found</h2>
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-xs text-brand-400 font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-6">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-200">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Departments</span>
      </Link>

      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 font-mono font-bold text-xs border border-brand-500/30">
                {department.code}
              </span>
              <span className="text-xs text-slate-400">Department Portal</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100">{department.name} Department</h1>
            <p className="text-xs text-slate-300">{department.description}</p>
          </div>

          <Link
            to={`/create-complaint?dept=${department.name}`}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white font-bold text-xs shadow-xl shadow-brand-500/25 transition-all flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>File Department Complaint</span>
          </Link>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Maintenance & Updates */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Active Maintenance & Work Notices</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {department.activeMaintenance || 'No active disruptions reported. All ward services operating normally.'}
          </p>
        </div>

        {/* Leadership & Emergency */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Department Contacts</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400">Head of Department:</span>
              <p className="font-bold text-slate-200">{department.headOfDepartment || 'Chief Executive Engineer'}</p>
            </div>
            <div>
              <span className="text-slate-400">24/7 Direct Emergency Helpline:</span>
              <p className="font-mono font-extrabold text-brand-400 text-sm">{department.emergencyContact}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DepartmentPage;
