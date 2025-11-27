# Debugging Guide - Blank Screen Issue

## Symptoms
- Application shows blank white screen
- Buttons don't work when clicked
- Text input doesn't respond to typing

## How to Diagnose

### Step 1: Check the Console
1. Open DevTools (should be open automatically in development mode, or press `Ctrl+Shift+I`)
2. Look at the Console tab
3. Check for:
   - Red error messages
   - Messages starting with "Renderer:" or "App:"
   - Any warnings about missing state

### Step 2: Verify Main Process is Running
The main process should:
- Initialize the database
- Connect to the signal server
- Send initial state to the renderer

Check the terminal where you ran the app for:
- "Main: connecting to signal server"
- "Connected to server"
- Any error messages

### Step 3: Check IPC Communication
In the console, you should see:
- "Renderer: index.js loaded"
- "Renderer: DOMContentLoaded"
- "Renderer: Rendering React app"
- "App: componentDidMount called"
- "App: Requesting state from main process"
- "App: updateState called with: ..."

If you see "App: No state received from main process after 2 seconds", the main process isn't responding.

## Common Issues

### Issue 1: Main Process Not Running
**Solution:** Make sure you're running the app correctly:
- For development: `npm start` (runs both dev server and Electron)
- For built version: `npm run start:built` (builds first, then runs)

### Issue 2: Signal Server Not Running
The app tries to connect to a signal server. If it fails, the app might not initialize properly.

### Issue 3: JavaScript Errors
Check the console for:
- Module not found errors
- Undefined variable errors
- React rendering errors

### Issue 4: State Not Received
If the main process doesn't send state, the UI will be blank. Check:
- Main process console for errors
- IPC handlers are registered
- Database initialization completed

## Quick Fixes

1. **Rebuild the app:**
   ```bash
   npm run bundle
   npm run electron:built
   ```

2. **Clear and restart:**
   - Close all Electron windows
   - Delete `app` folder contents (keeps node_modules)
   - Run `npm run bundle` again
   - Restart the app

3. **Check Electron version compatibility:**
   - Current version: Electron 13.1.3
   - Make sure all dependencies are installed: `npm install`

