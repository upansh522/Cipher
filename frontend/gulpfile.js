const spawn = require('child_process').spawn
const { watch } = require('gulp')
const waitOn = require('wait-on')
const path = require('path')
var p

const SRC_FILES = [
  './src/main/*.js',
  './src/main/windows/*.js',
  './src/main/lib/*.js'
]
const ELECTRON = process.platform === 'win32' 
  ? path.join(__dirname, 'node_modules', '.bin', 'electron.cmd')
  : path.join(__dirname, 'node_modules', '.bin', 'electron')
const DEV_SERVER = process.env.CIPHORA_DEV_SERVER ?? 'tcp:127.0.0.1:9000'
const DEBUG = false
let args = ['.']
let waitingForRenderer = null

async function waitForRenderer () {
  if (!waitingForRenderer) {
    waitingForRenderer = waitOn({
      resources: [DEV_SERVER],
      interval: 100,
      timeout: 60000,
      tcpTimeout: 1000
    }).catch(err => {
      waitingForRenderer = null
      throw err
    })
  }
  return waitingForRenderer
}
// Start the electron process.
async function electron () {
  // kill previous spawned process
  if (p) {
    p.kill()
  }

  await waitForRenderer()

  if (DEBUG) args.unshift('--inspect=5858')
  // `spawn` a child `gulp` process linked to the parent `stdio`
  p = await spawn(ELECTRON, args, {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      DEBUG: 'simple-peer'
    }
  })
}

exports.default = () => {
  watch(
    SRC_FILES,
    {
      queue: false,
      ignoreInitial: false // Execute task on startup
    },
    electron
  )
}
