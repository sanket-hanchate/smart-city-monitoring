import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { markNotificationRead, markAllNotificationsRead } from '../../redux/slices/notificationSlice';
import { Bell, CheckCheck, X, Clock, FileText } from 'lucide-react';

const NotificationDrawer = ({ onClose }) => {
  const { items, unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();

  const handleMarkAllRead = () => {
    dispatch(markAllNotificationsRead());
  };

  const handleItemClick = (id) => {
    dispatch(markNotificationRead(id));
  };

  return (
    <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-3xl glass-panel shadow-2xl p-4 border border-slate-700 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-brand-400" />
          <span className="font-bold text-sm text-slate-200">Notifications</span>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs">
              {unreadCount} new
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-[11px] font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          )}
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="mt-3 max-h-80 overflow-y-auto space-y-2 pr-1">
        {items.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400 space-y-1">
            <Bell className="w-6 h-6 text-slate-600 mx-auto" />
            <p>No notifications yet</p>
          </div>
        ) : (
          items.map((notif) => (
            <div
              key={notif._id}
              onClick={() => handleItemClick(notif._id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                notif.isRead
                  ? 'bg-slate-900/40 border-slate-800/80 text-slate-400'
                  : 'bg-slate-800/80 border-brand-500/30 text-slate-100 shadow-md'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="font-bold text-xs text-slate-200">{notif.title}</p>
                <span className="text-[10px] text-slate-500 flex items-center gap-1 shrink-0">
                  <Clock className="w-3 h-3" />
                  {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-2">{notif.message}</p>

              {notif.complaintId && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-brand-400 font-bold bg-brand-500/10 px-2 py-0.5 rounded">
                  <FileText className="w-3 h-3" />
                  {notif.complaintId}
                </span>
              )}
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default NotificationDrawer;
