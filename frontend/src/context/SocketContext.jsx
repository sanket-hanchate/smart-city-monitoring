import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useSelector, useDispatch } from 'react-redux';
import { addNotificationFromSocket } from '../redux/slices/notificationSlice';
import { updateComplaintInState } from '../redux/slices/complaintSlice';
import toast from 'react-hot-toast';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const newSocket = io(window.location.origin, {
      transports: ['websocket', 'polling'],
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Socket connected client side:', newSocket.id);
      if (user) {
        newSocket.emit('join_user', user.id || user._id);
        newSocket.emit('join_role', user.role);
      }
    });

    newSocket.on('notification', (notifData) => {
      toast((t) => (
        <div className="flex items-start gap-3">
          <div className="bg-brand-600 text-white p-2 rounded-lg font-bold text-xs">NOTIF</div>
          <div>
            <p className="font-semibold text-sm text-slate-100">{notifData.title}</p>
            <p className="text-xs text-slate-300">{notifData.message}</p>
          </div>
        </div>
      ), { duration: 5000 });

      dispatch(addNotificationFromSocket(notifData));
    });

    newSocket.on('complaint_updated', (updatedComplaint) => {
      dispatch(updateComplaintInState(updatedComplaint));
    });

    return () => newSocket.close();
  }, [user?._id || user?.id, user?.role, dispatch]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
