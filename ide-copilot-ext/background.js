// background.js (MV3 service worker)
const IDE_WS = 'ws://localhost:8080';
const CURSOR_WS = 'ws://localhost:3001';
const POLL_INTERVAL = 3000;
let ideSocket = null;
let cursorSocket = null;
let lastHealth = {};

chrome.runtime.onStartup.addListener(start);
chrome.runtime.onInstalled.addListener(start);
start();

function start() {
  connectIDE();
  connectCursor();
  setInterval(scanTabConsole, POLL_INTERVAL);
}

function connectIDE() {
  if (ideSocket) return;
  try {
    ideSocket = new WebSocket(IDE_WS);
    ideSocket.onopen = () => pushStatus({ideWs: 'up'});
    ideSocket.onclose = () => { ideSocket = null; pushStatus({ideWs: 'down'}); };
    ideSocket.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.type === 'pong') return;
      cursorSocket?.send(JSON.stringify({from: 'ide', ...msg}));
    };
  } catch {}
}

function connectCursor() {
  if (cursorSocket) return;
  try {
    cursorSocket = new WebSocket(CURSOR_WS);
    cursorSocket.onopen = () => pushStatus({cursorWs: 'up'});
    cursorSocket.onclose = () => { cursorSocket = null; pushStatus({cursorWs: 'down'}); };
    cursorSocket.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.to === 'ide') ideSocket?.send(JSON.stringify(msg.payload));
    };
  } catch {}
}

async function scanTabConsole() {
  const tabs = await chrome.tabs.query({url: ['http://localhost:3000/*','http://127.0.0.1:3000/*']});
  if (!tabs.length) return;
  const tabId = tabs[0].id;
  await chrome.scripting.executeScript({target: {tabId}, files: ['content-script.js']});
  const res = await chrome.tabs.sendMessage(tabId, {action: 'getErrors'});
  if (res) pushStatus({errors: res});
}

function pushStatus(patch) {
  lastHealth = {...lastHealth, ...patch};
  chrome.storage.local.set({health: lastHealth});
  chrome.runtime.sendMessage({type: 'status', payload: lastHealth}).catch(()=>{});
}