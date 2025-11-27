// Simple signaling WebSocket server for local development
// Run with: node scripts/signal-server.js
'use strict'

const WebSocket = require('ws')
const url = require('url')
const qs = require('querystring')

const PORT = 7000
const wss = new WebSocket.Server({ port: PORT })

// Map of userId -> ws
const clients = new Map()

wss.on('connection', (ws, req) => {
  const parsed = url.parse(req.url)
  const params = qs.parse(parsed.query)
  const id = params.id || params.publicKey || null
  if (id) {
    clients.set(id, ws)
    console.log(`Client connected: ${id}`)
  } else {
    console.log('Client connected: no id provided')
  }

  ws.on('message', message => {
    try {
      const msg = JSON.parse(message)
      // msg is expected to be { type, senderId, ... }
      const { type, senderId, receiverId, ...rest } = msg
      const payload = JSON.stringify({ event: type, data: { senderId, ...rest } })

      if (receiverId) {
        const target = clients.get(receiverId)
        if (target && target.readyState === WebSocket.OPEN) {
          target.send(payload)
          console.log(`Relayed ${type} from ${senderId} -> ${receiverId}`)
        } else {
          // Notify sender that receiver is unknown/offline
          ws.send(JSON.stringify({ event: 'unknown-receiver', data: { type, receiverId } }))
          console.log(`Receiver ${receiverId} not found for ${type} from ${senderId}`)
        }
      } else {
        // Broadcast to all (fallback)
        console.log(`Broadcasting ${type} from ${senderId}`)
        for (const [uid, client] of clients.entries()) {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(payload)
          }
        }
      }
    } catch (err) {
      console.error('Invalid message', err)
    }
  })

  ws.on('close', () => {
    if (id && clients.get(id) === ws) {
      clients.delete(id)
      console.log(`Client disconnected: ${id}`)
    }
  })
})

console.log(`Simple signal server listening on ws://127.0.0.1:${PORT}`)
