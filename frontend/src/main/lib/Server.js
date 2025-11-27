'use strict'
/**
 * Signal class
 * Sends and receives signals from peers and signal events from server
 */

const WebSocket = require('ws'),
  EventEmitter = require('events'),
  { encode } = require('querystring'),
  { WS_URI } = require('../../config')

module.exports = class Server extends EventEmitter {
  constructor () {
    // Ensure singleton
    if (!!Server.instance) {
      return Server.instance
    }

    // Call EventEmitter constructor
    super()

    this._id = null
    this._ws = null

    // Bindings
    this.connect = this.connect.bind(this)
    this._emit = this._emit.bind(this)
    this.send = this.send.bind(this)

    Server.instance = this
  }

  // Connects to signal server
  connect (userId, authRequest) {
    this._id = userId
    // Build ws uri with authentication querystring data and include user id
    const wsAuthURI = WS_URI + '?' + encode(Object.assign({}, authRequest, { id: userId }))
    console.log('Server: connecting to', wsAuthURI)
    return new Promise((resolve, reject) => {
      try {
        this._ws = new WebSocket(wsAuthURI)
      } catch (err) {
        console.error('Server: WebSocket construction failed', err)
        return reject(err)
      }

      // Add event listeners
      this._ws.on('message', this._emit)
      this._ws.on('open', () => {
        console.log('Server: websocket open')
        resolve()
      })
      this._ws.on('error', err => {
        console.error('Server: websocket error', err && err.message ? err.message : err)
        reject(err)
      })
    })
  }

  // Sends signal to a peer (via server)
  send (type, extras = {}, cb) {
    const msg = JSON.stringify({ type, senderId: this._id, ...extras })
    if (!cb) {
      return new Promise((resolve, reject) => this._ws.send(msg, null, resolve))
    }
    this._ws.send(msg, null, cb)
  }

  // Emits a received signal event
  _emit (msg) {
    const { event, data } = JSON.parse(msg)
    console.log(`Signal event: ${event}`)
    this.emit(event, data)
  }
}
