import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import API from '../../services/api';
import { fetchComplaints, updateComplaintStatusThunk } from '../../redux/slices/complaintSlice';
import {
  Wrench,
  CheckCircle2,
  Clock,
  AlertCircle,
  Megaphone,
  Upload,
  X,
  MessageSquare,
  Search,
  MapPin,
  Calendar,
  Send,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

const SupervisorDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { items: complaints, loading } = useSelector((state) => state.complaints);
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState('Assigned');
  const [searchQuery, setSearchQuery] = useState('');

  // Status update modal
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [targetStatus, setTargetStatus] = useState('');
  const [remarks, setRemarks] = useState('');
  const [workNotes, setWorkNotes] = useState('');
  const [proofImageFile, setProofImageFile] = useState(null);
  const [proofPreview, setProofPreview] = useState('');
  const [updating, setUpdating] = useState(false);

  // Announcement Form Modal
  const [isAnnounceModalOpen, setIsAnnounceModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  const handleOpenStatusModal = (complaint, status) => {
    setSelectedComplaint(complaint);
    setTargetStatus(status);
    setRemarks('');
    setWorkNotes('');
    setProofImageFile(null);
    setProofPreview('');
  };

  const handleStatusSubmit = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    setUpdating(true);

    const formData = new FormData();
    formData.append('status', targetStatus);
    formData.append('remarks', remarks);
    formData.append('workNotes', workNotes);
    if (proofImageFile) {
      formData.append('proofImage', proofImageFile);
    }

    const res = await dispatch(updateComplaintStatusThunk({ id: selectedComplaint._id, formData }));
    setUpdating(false);

    if (updateComplaintStatusThunk.fulfilled.match(res)) {
      setSelectedComplaint(null);
      dispatch(fetchComplaints());
    }
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await API.post('/announcements', {
        title: annTitle,
        content: annContent,
        department: user?.department || 'General',
        pinCode: user?.pinCode || 'All',
      });
      toast.success('Announcement broadcasted on Smart City Portal!');
      setIsAnnounceModalOpen(false);
      setAnnTitle('');
      setAnnContent('');
    } catch (err) {
      toast.error('Failed to post announcement');
    }
  };

  const pendingComplaints = complaints.filter((c) => c.status === 'Pending');
  const workingComplaints = complaints.filter((c) => c.status === 'Accepted' || c.status === 'Working');
  const resolvedComplaints = complaints.filter((c) => c.status === 'Resolved' || c.status === 'Closed');

  const getTabComplaints = () => {
    let list = complaints;
    if (activeTab === 'Pending') list = pendingComplaints;
    if (activeTab === 'Working') list = workingComplaints;
    if (activeTab === 'Resolved') list = resolvedComplaints;

    if (searchQuery) {
      list = list.filter(
        (c) =>
          c.complaintId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.complaintType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return list;
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            <Wrench className="w-3.5 h-3.5" />
            <span>Supervisor Duty Workspace</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100 mt-1">
            Department: {user?.department} (PIN {user?.pinCode})
          </h1>
          <p className="text-xs text-slate-400">Manage ward complaints, dispatch crews & broadcast public work updates</p>
        </div>

        <button
          onClick={() => setIsAnnounceModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
        >
          <Megaphone className="w-4 h-4" />
          <span>Post Portal Announcement</span>
        </button>
      </div>

      {/* KPI Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-3">
          <div className="p-3 rounded-xl bg-brand-500/20 text-brand-400 font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Total Ward Issues</p>
            <p className="text-xl font-extrabold text-slate-100">{complaints.length}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Pending Acceptance</p>
            <p className="text-xl font-extrabold text-slate-100">{pendingComplaints.length}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 font-bold">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Work In Progress</p>
            <p className="text-xl font-extrabold text-slate-100">{workingComplaints.length}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-3">
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Resolved & Closed</p>
            <p className="text-xl font-extrabold text-slate-100">{resolvedComplaints.length}</p>
          </div>
        </div>
      </div>

      {/* Tabs & Search Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto max-w-full text-xs">
          {['Assigned', 'Pending', 'Working', 'Resolved'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                activeTab === tab
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab} Queue
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search complaint ID..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Complaints List Table / Grid */}
      <div className="space-y-4">
        {getTabComplaints().length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center text-slate-400 border border-slate-800">
            <p className="text-sm font-semibold">No complaints in {activeTab} queue.</p>
          </div>
        ) : (
          getTabComplaints().map((c) => (
            <div key={c._id} className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 font-mono font-bold text-xs">
                    {c.complaintId}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {c.status}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">• {c.department}</span>
                </div>

                <h3 className="font-extrabold text-sm text-slate-100">{c.complaintType}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{c.description}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    {c.location?.address} (PIN: {c.location?.pinCode})
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Supervisor Action Workflow Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {c.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => handleOpenStatusModal(c, 'Accepted')}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
                    >
                      Accept Issue
                    </button>
                    <button
                      onClick={() => handleOpenStatusModal(c, 'Rejected')}
                      className="px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs border border-rose-500/40"
                    >
                      Reject
                    </button>
                  </>
                )}

                {c.status === 'Accepted' && (
                  <button
                    onClick={() => handleOpenStatusModal(c, 'Working')}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors"
                  >
                    Start Work
                  </button>
                )}

                {c.status === 'Working' && (
                  <button
                    onClick={() => handleOpenStatusModal(c, 'Resolved')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-colors"
                  >
                    Upload Proof & Resolve
                  </button>
                )}

                {(c.status === 'Resolved' || c.status === 'Closed') && (
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </span>
                )}
              </div>

            </div>
          ))
        )}
      </div>

      {/* Status Update & Proof Upload Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-sm text-slate-100">
                Update Status to: <strong className="text-amber-400">{targetStatus}</strong>
              </h3>
              <button onClick={() => setSelectedComplaint(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleStatusSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Supervisor Remarks</label>
                <textarea
                  rows={2}
                  required
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder={`Describe action taken for ${targetStatus}...`}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {targetStatus === 'Working' || targetStatus === 'Resolved' ? (
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Work Notes / Crew Details</label>
                  <input
                    type="text"
                    value={workNotes}
                    onChange={(e) => setWorkNotes(e.target.value)}
                    placeholder="Replacement PVC pipe installed by Crew #4..."
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              ) : null}

              {targetStatus === 'Resolved' && (
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Completion Evidence Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProofImageFile(e.target.files[0])}
                    className="w-full text-xs text-slate-400"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={updating}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Confirm Status Update</span>}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Broadcast Public Announcement Modal */}
      {isAnnounceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-sm text-slate-100">Broadcast City Portal Notice</h3>
              <button onClick={() => setIsAnnounceModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Notice Title</label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Water pipeline repair work in progress in Ward 12"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Notice Details</label>
                <textarea
                  rows={4}
                  required
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  placeholder="Inform citizens about maintenance schedules, work progress, or completions..."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Publish Notice to Smart City Portal</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default SupervisorDashboard;
