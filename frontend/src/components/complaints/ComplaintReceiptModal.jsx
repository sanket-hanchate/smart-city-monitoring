import React, { useRef } from 'react';
import { Building2, Printer, X, CheckCircle2, ShieldCheck, MapPin, Calendar } from 'lucide-react';

const ComplaintReceiptModal = ({ complaint, onClose }) => {
  const receiptRef = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Top Controls */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm text-slate-200">Official Municipal Receipt</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-md transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div ref={receiptRef} className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-6 text-slate-200 print:bg-white print:text-black">
          
          {/* Receipt Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:border-black">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-xl">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-extrabold text-base tracking-tight text-white print:text-black">SMART CITY MUNICIPAL CORPORATION</h3>
                <p className="text-xs text-slate-400 print:text-gray-600">Citizen Grievance & Public Redressal Portal</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-brand-500/20 text-brand-300 font-mono font-bold text-xs rounded-lg border border-brand-500/30 print:border-black print:text-black">
                {complaint.complaintId}
              </span>
              <p className="text-[10px] text-slate-400 mt-1 print:text-gray-600">Date: {new Date(complaint.createdAt).toLocaleString()}</p>
            </div>
          </div>

          {/* Grievance Details Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 print:text-gray-600">Complainant Name:</span>
              <p className="font-bold text-slate-100 print:text-black">{complaint.citizen?.name || 'Citizen'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 print:text-gray-600">Contact Phone:</span>
              <p className="font-bold text-slate-100 print:text-black">{complaint.citizen?.phone || 'N/A'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 print:text-gray-600">Department:</span>
              <p className="font-bold text-slate-100 print:text-black">{complaint.department}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 print:text-gray-600">Complaint Category:</span>
              <p className="font-bold text-slate-100 print:text-black">{complaint.complaintType}</p>
            </div>
          </div>

          {/* Description */}
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs print:border-gray-300 print:bg-gray-50">
            <span className="text-slate-400 font-semibold print:text-gray-700">Problem Description:</span>
            <p className="text-slate-200 leading-relaxed print:text-black">{complaint.description}</p>
          </div>

          {/* Location */}
          <div className="flex items-start gap-2 text-xs text-slate-300 print:text-black">
            <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-200 print:text-black">Location Address:</p>
              <p className="text-slate-400 print:text-gray-700">{complaint.location?.address} (PIN: {complaint.location?.pinCode}, {complaint.location?.city})</p>
            </div>
          </div>

          {/* Status & Assignment */}
          <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-between text-xs print:border-black print:bg-white">
            <div>
              <span className="text-slate-400 print:text-gray-700">Current Status:</span>
              <p className="font-extrabold text-brand-300 text-sm print:text-black">{complaint.status}</p>
            </div>
            <div className="text-right">
              <span className="text-slate-400 print:text-gray-700">Assigned Officer / Supervisor:</span>
              <p className="font-bold text-slate-200 print:text-black">{complaint.assignedSupervisor?.name || 'Department Routing Active'}</p>
            </div>
          </div>

          {/* Barcode / Verification Footer */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 print:border-black print:text-gray-600">
            <p>Verification Security Code: {complaint._id}</p>
            <p>Smart City Municipal Portal System Generated Document</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ComplaintReceiptModal;
