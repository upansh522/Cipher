const WebSocket = require('ws');

console.log('Attempting to crash server...');
try {
    const ws = new WebSocket('ws://localhost:7000/?publicKey=bad&timestamp=123&signature=bad');
    ws.on('open', () => console.log('Connected (unexpected)'));
    ws.on('error', (err) => console.log('Connection error (expected):', err.message));
    ws.on('close', () => console.log('Connection closed'));
} catch (e) {
    console.error('Script error:', e);
}
