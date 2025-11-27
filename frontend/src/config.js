'use strict'
/**
 * Configuration
 */

const path = require('path'),
  { app } = require('electron'),
  { is } = require('electron-util')

const CONFIG = {
  LOAD_URL: `file://${path.join(__dirname, '../app/index.html')}`,
  WS_URI: 'ws://cipher.com',
  DB_PATH: path.join(app.getPath('userData'), 'ciphora.db'),
  MEDIA_DIR: path.join(app.getPath('userData'), 'media'),
  MAIN_WIN_WIDTH: 875,
  MAIN_WIN_HEIGHT: 500
}

const CONFIG_DEV = {
  ...CONFIG,
  // Use 127.0.0.1 to avoid potential localhost IPv6/IPv4 resolution races
  LOAD_URL: 'http://127.0.0.1:9000',
  WS_URI: 'ws://127.0.0.1:7000',
  MAIN_WIN_WIDTH: 875,
  MAIN_WIN_HEIGHT: 500
}

// Check NODE_ENV first, then fall back to is.development
// This allows running built files with NODE_ENV=production
const isDevMode = process.env.NODE_ENV !== 'production' && is.development

module.exports = isDevMode ? CONFIG_DEV : CONFIG
