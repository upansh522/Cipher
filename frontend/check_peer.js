const Peer = require('./src/main/lib/simple-peer');
const wrtc = require('wrtc');

console.log('Checking wrtc DataChannel...');
const pc = new wrtc.RTCPeerConnection();
const dc = pc.createDataChannel('test');

if (typeof dc.write === 'function') {
    console.log('DataChannel has .write() method (Stream-like)');
} else {
    console.log('DataChannel DOES NOT have .write() method');
}

if (typeof dc.pipe === 'function') {
    console.log('DataChannel has .pipe() method');
} else {
    console.log('DataChannel DOES NOT have .pipe() method');
}

pc.close();
