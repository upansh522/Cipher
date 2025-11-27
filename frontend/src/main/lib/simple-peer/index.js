"use strict"

// Shim to re-export the npm `simple-peer` package so local relative
// requires in the codebase (require('./simple-peer')) resolve correctly.
module.exports = require('simple-peer')
