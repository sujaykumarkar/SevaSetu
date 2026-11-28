import { io } from 'socket.io-client';

// Point this to your Node.js + Express + Socket.io backend
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ['websocket'],
    });
  }
  return socket;
}

export function connectSocket() {
  const s = getSocket();
  if (!s.connected) s.connect();
  return s;
}

export function disconnectSocket() {
  if (socket && socket.connected) socket.disconnect();
}

// Example usage in a page:
// import { connectSocket } from '../utils/socket';
// useEffect(() => {
//   const socket = connectSocket();
//   socket.on('sos:new', (alert) => { ... });
//   socket.emit('sos:create', payload);
//   return () => socket.off('sos:new');
// }, []);
