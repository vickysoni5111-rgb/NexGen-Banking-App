const socketIo = require('socket.io');

function initializeRealtime(server) {
  const io = socketIo(server, {
    cors: { origin: "*" } // Development ke liye sabhi origins allow hain
  });

  io.on('connection', (socket) => {
    console.log('✅ Client connected:', socket.id);

    // 1. Live Balance Update (Har 5 second mein)
    const balanceInterval = setInterval(() => {
      const newBalance = (54230 + (Math.random() * 100)).toFixed(2);
      socket.emit('balance-update', newBalance);
    }, 5000);

    // 2. Live Credit Score (Har 10 second mein)
    const scoreInterval = setInterval(() => {
      const newScore = Math.floor(750 + (Math.random() * 50));
      socket.emit('score-update', newScore);
    }, 10000);

    socket.on('disconnect', () => {
      clearInterval(balanceInterval);
      clearInterval(scoreInterval);
      console.log('❌ Client disconnected');
    });
  });
}

module.exports = { initializeRealtime };