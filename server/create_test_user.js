const WebSocket = require('ws');
const openpgp = require('openpgp');

async function createTestUser() {
  console.log('Generating PGP Key Pair...');
  const { privateKeyArmored, publicKeyArmored } = await openpgp.generateKey({
    curve: 'curve25519',
    userIds: [{ name: 'Test User', email: 'test@ciphora.com' }],
    passphrase: ''
  });

  console.log('Key generated.');
  
  const { keys: [privateKeyObj] } = await openpgp.key.readArmored(privateKeyArmored);
  const { keys: [publicKeyObj] } = await openpgp.key.readArmored(publicKeyArmored);

  const fingerprint = publicKeyObj.getFingerprint();
  console.log('\n---------------------------------------------------');
  console.log('TEST USER ID (Copy this to the "To:" field):');
  console.log(fingerprint);
  console.log('---------------------------------------------------\n');

  // Authenticate
  const timestamp = new Date().toISOString();
  const { signature: detachedSignature } = await openpgp.sign({
    message: openpgp.cleartext.fromText(timestamp),
    privateKeys: [privateKeyObj],
    detached: true
  });

  const query = `publicKey=${encodeURIComponent(publicKeyArmored)}&timestamp=${encodeURIComponent(timestamp)}&signature=${encodeURIComponent(detachedSignature)}`;
  const wsUrl = `ws://localhost:7000/?${query}`;

  console.log('Connecting to server...');
  const ws = new WebSocket(wsUrl);

  ws.on('open', () => {
    console.log('Connected to server as Test User!');
    console.log('Waiting for messages...');
    setInterval(() => {
      console.log('TEST USER ID:', fingerprint);
    }, 5000);
  });

  ws.on('message', (data) => {
    console.log('Received message:', data.toString());
    try {
        const response = JSON.parse(data);
        const { event, data: msgData } = response;

        if (event === 'chat-request') {
            console.log('Received chat request from:', msgData.senderId); // Server might not send senderId in data, but let's check
            // We need to accept it.
            // The server expects a message with type 'chat-accept'
            // We need to extract the senderId from the request to know who to reply to.
            // The server relays the message. Let's see what the server sends.
            // Server.js: this._peers[receiverId]._emit(type, msg)
            // msg comes from the sender.
            // Sender (frontend) sends: { senderPublicKey, receiverId } via server.send('chat-request', ...)
            // Wait, frontend uses server.send which wraps it?
            // Frontend src/main/lib/Server.js: send (type, data) { this._socket.send(JSON.stringify({ type, ...data })) }
            // So the message the server receives is { type: 'chat-request', senderPublicKey, receiverId } + senderId (added by server validation?)
            // Server.js _validatePeerMessage adds nothing but validates.
            // So the message is { type: 'chat-request', senderPublicKey, receiverId, senderId, ... }
            
            // So msgData contains { senderPublicKey, receiverId, senderId, ... }
            
            const reply = {
                type: 'chat-accept',
                receiverId: msgData.senderId,
                senderId: fingerprint,
                senderPublicKey: publicKeyArmored
            };
            console.log('Accepting chat request...', reply);
            ws.send(JSON.stringify(reply));
        }
        
        // Auto-reply if it's a text message
        if (event === 'message' && msgData.contentType === 'text' && msgData.senderId !== fingerprint) {
            console.log('Replying to message...');
             const reply = {
                type: 'message',
                receiverId: msgData.senderId,
                senderId: fingerprint,
                contentType: 'text',
                content: 'Hello! I am a test user. I received your message: ' + msgData.content,
                timestamp: new Date().toISOString(),
                id: 'reply-' + Date.now()
            };
            ws.send(JSON.stringify(reply));
        }
    } catch (e) {
        console.error('Error handling message:', e);
    }
  });

  ws.on('error', (err) => {
    console.error('Connection error:', err.message);
  });

  ws.on('close', () => {
    console.log('Connection closed.');
  });
}

createTestUser();
