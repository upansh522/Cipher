const Peer = require('./frontend/src/main/lib/simple-peer');
const wrtc = require('wrtc');

console.log('Checking Peer prototype...');
if (Peer.prototype.createDataChannel) {
    console.log('Peer.prototype.createDataChannel EXISTS');
} else {
    console.log('Peer.prototype.createDataChannel DOES NOT EXIST');
}

try {
    const p = new Peer({ initiator: true, wrtc });
    console.log('Peer instance created.');
    if (p.createDataChannel) {
        console.log('p.createDataChannel EXISTS');
    } else {
        console.log('p.createDataChannel DOES NOT EXIST');
    }
    p.destroy();
} catch (e) {
    console.error('Error creating peer:', e);
}
