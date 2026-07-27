let io;

const initSocket = (server) => {
  const { Server } = require('socket.io');
  io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Join personal user room
    socket.on('join_user', (userId) => {
      if (userId) {
        socket.join(`user_${userId}`);
        console.log(`Socket ${socket.id} joined user_${userId}`);
      }
    });

    // Join role room
    socket.on('join_role', (role) => {
      if (role) {
        socket.join(`role_${role}`);
        console.log(`Socket ${socket.id} joined role_${role}`);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

const emitNotification = (recipientId, notificationData) => {
  try {
    if (io) {
      io.to(`user_${recipientId}`).emit('notification', notificationData);
    }
  } catch (err) {
    console.error('Socket emit error:', err.message);
  }
};

const emitRoleNotification = (role, notificationData) => {
  try {
    if (io) {
      io.to(`role_${role}`).emit('notification', notificationData);
    }
  } catch (err) {
    console.error('Socket role emit error:', err.message);
  }
};

const emitComplaintUpdate = (complaint) => {
  try {
    if (io) {
      io.emit('complaint_updated', complaint);
    }
  } catch (err) {
    console.error('Socket complaint emit error:', err.message);
  }
};

module.exports = {
  initSocket,
  getIO,
  emitNotification,
  emitRoleNotification,
  emitComplaintUpdate,
};
