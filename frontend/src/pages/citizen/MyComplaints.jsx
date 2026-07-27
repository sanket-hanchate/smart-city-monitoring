import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchComplaints, submitFeedbackThunk } from '../../redux/slices/complaintSlice';
import ComplaintCard from '../../components/complaints/ComplaintCard';
import ComplaintReceiptModal from '../../components/complaints/ComplaintReceiptModal';
import API from '../../services/api';
import { Search, Filter, Star, Clock, CheckCircle2, X, FileText, MapPin, Calendar, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const MyComplaints = () => {
  const { items: complaints, loading } = useSelector((state) => state.complaints);
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [timelineComplaint, setTimelineComplaint] = useState(null);
  const [timelineHistory, setTimelineHistory] = useState([]);

  // Rating Modal state
  const [ratingComplaint, setRatingComplaint] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  const handleOpenTimeline = async (c) => {
    setTimelineComplaint(c);
    try {
      const res = await API.get(`/complaints/${c._id}`);
      if (res.data?.history) {
        setTimelineHistory(res.data.history);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (!ratingComplaint) return;
    await dispatch(submitFeedbackThunk({ id: ratingComplaint._id, rating: ratingValue, feedback: feedbackText }));
    setRatingComplaint(null);
    dispatch(fetchComplaints());
  };

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch =
      c.complaintId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.complaintType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100">My Filed Complaints</h1>
          <p className="text-xs text-slate-400">Track status updates, download official receipts, and rate resolved issues</p>
        </div>
      </div>

      {/* Search & Filter Header Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Complaint ID (e.g. CMP-2026-000001)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-brand-500"
          />
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 sm:pb-0 text-xs">
          {['All', 'Pending', 'Accepted', 'Working', 'Resolved', 'Closed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors shrink-0 ${
                statusFilter === st
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Complaint Cards */}
      {loading ? (
        <div className="py-16 text-center">
          <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : filteredComplaints.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center text-slate-400 border border-slate-800 space-y-2">
          <FileText className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="font-bold text-slate-200 text-sm">No complaints found matching your search</p>
          <p className="text-xs text-slate-400">File a new issue to monitor your municipal ward status.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredComplaints.map((c) => (
            <ComplaintCard
              key={c._id}
              complaint={c}
              onViewDetails={handleOpenTimeline}
              onOpenReceipt={(complaint) => setSelectedReceipt(complaint)}
              onOpenRating={(complaint) => setRatingComplaint(complaint)}
            />
          ))}
        </div>
      )}

      {/* Formal Printable Receipt Modal */}
      {selectedReceipt && (
        <ComplaintReceiptModal
          complaint={selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
        />
      )}

      {/* Timeline Audit Trail Drawer / Modal */}
      {timelineComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-brand-400">{timelineComplaint.complaintId}</span>
                <h3 className="font-extrabold text-base text-slate-100">{timelineComplaint.complaintType}</h3>
              </div>
              <button onClick={() => setTimelineComplaint(null)} className="p-1 rounded-xl text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Audit History Timeline */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Status Workflow Timeline</h4>
              
              <div className="relative pl-6 border-l-2 border-slate-800 space-y-6">
                {timelineHistory.map((step, idx) => (
                  <div key={step._id || idx} className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-brand-500 border-2 border-slate-900 shadow-md"></div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-brand-300">{step.status}</span>
                        <span className="text-[10px] text-slate-500">{new Date(step.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-slate-300">{step.remarks}</p>
                      {step.imageUrl && (
                        <img src={step.imageUrl} alt="Work Proof" className="mt-2 w-48 h-32 object-cover rounded-xl border border-slate-700" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Rating & Feedback Modal */}
      {ratingComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-sm text-slate-100">Rate Complaint Resolution</h3>
              <button onClick={() => setRatingComplaint(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRatingSubmit} className="space-y-4">
              <div className="text-center space-y-2">
                <p className="text-xs text-slate-300 font-medium">How satisfied are you with the work performed?</p>
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingValue(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= ratingValue ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Feedback Comments</label>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share feedback on resolution speed and quality..."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-brand-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
              >
                Submit Citizen Rating
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyComplaints;
