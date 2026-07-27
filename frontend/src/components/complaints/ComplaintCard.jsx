import React from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Wrench,
  XCircle,
  MapPin,
  Calendar,
  UserCheck,
  FileText,
  Star,
  Eye
} from 'lucide-react';

const statusConfig = {
  Pending: { label: 'Pending', bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40', icon: Clock },
  Accepted: { label: 'Accepted', bg: 'bg-blue-500/20 text-blue-300 border-blue-500/40', icon: CheckCircle2 },
  Working: { label: 'In Progress', bg: 'bg-purple-500/20 text-purple-300 border-purple-500/40', icon: Wrench },
  Resolved: { label: 'Resolved', bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', icon: CheckCircle2 },
  Closed: { label: 'Closed', bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40', icon: CheckCircle2 },
  Rejected: { label: 'Rejected', bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40', icon: XCircle },
};

const ComplaintCard = ({ complaint, onViewDetails, onOpenReceipt, onOpenRating }) => {
  const statusInfo = statusConfig[complaint.status] || statusConfig.Pending;
  const StatusIcon = statusInfo.icon;

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 flex flex-col justify-between transition-all">
      <div>
        {/* Header: Complaint ID + Status Badge */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 text-xs font-mono font-bold border border-brand-500/30">
              {complaint.complaintId}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              {complaint.department}
            </span>
          </div>

          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${statusInfo.bg}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{statusInfo.label}</span>
          </span>
        </div>

        {/* Complaint Type & Title */}
        <h4 className="text-sm font-bold text-slate-100 mb-1.5 line-clamp-1">
          {complaint.complaintType}
        </h4>
        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {complaint.description}
        </p>

        {/* Image Preview thumbnail */}
        {complaint.imageUrl && (
          <div className="mb-4 overflow-hidden rounded-xl h-36 border border-slate-700/60 bg-slate-900">
            <img
              src={complaint.imageUrl}
              alt="Complaint evidence"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Location & Supervisor Details */}
        <div className="space-y-2 py-3 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
            <span className="truncate">{complaint.location?.address} (PIN: {complaint.location?.pinCode})</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
            </div>

            {complaint.assignedSupervisor && (
              <div className="flex items-center gap-1 text-slate-300">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px]">Supervisor: {complaint.assignedSupervisor.name?.split(' ')[0]}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <button
          onClick={() => onViewDetails(complaint)}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
        >
          <Eye className="w-3.5 h-3.5 text-brand-400" />
          <span>Timeline & Details</span>
        </button>

        <button
          onClick={() => onOpenReceipt(complaint)}
          title="Download Formal Complaint Receipt"
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
        >
          <FileText className="w-4 h-4 text-brand-400" />
        </button>

        {(complaint.status === 'Resolved' || complaint.status === 'Closed') && onOpenRating && (
          <button
            onClick={() => onOpenRating(complaint)}
            className="flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold border border-amber-500/40 transition-colors"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{complaint.rating ? `${complaint.rating}/5` : 'Rate'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ComplaintCard;
