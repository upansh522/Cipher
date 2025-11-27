// Simple WS client to test connecting to the local signal server
// Run with: node scripts/test-ws-client.js
'use strict'
const WebSocket = require('ws')
const url = 'ws://127.0.0.1:7000'
console.log('Testing websocket connection to', url)
const ws = new WebSocket(url)
ws.on('open', () => {
  console.log('Test WS: open')
  ws.send(JSON.stringify({ type: 'ping', senderId: 'test-client' }))
})
ws.on('message', (msg) => {
  console.log('Test WS: message', msg.toString())
})
ws.on('error', (err) => console.error('Test WS: error', err && err.message ? err.message : err))
ws.on('close', (code, reason) => console.log('Test WS: close', code, reason))
