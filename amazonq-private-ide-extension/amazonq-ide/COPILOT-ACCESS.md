# Copilot Access to Amazon Q IDE

## All Terminal Features Accessible

### Terminal Manager API
**Location**: `js/core/terminalManager.js`

```

const terminalManager = ide.terminalManager;

// Create new terminal
terminalManager.createTerminal('powershell');
terminalManager.createTerminal('bash');

// Split terminal
terminalManager.splitTerminal();

// Switch terminal
terminalManager.switchTerminal('terminal-1');

// Close terminal
terminalManager.closeTerminal('terminal-2');

// Change shell
terminalManager.changeShell('cmd');

// Get active terminal
const terminal = terminalManager.getActiveTerminal();

// Clear terminal
terminalManager.clear();

```

### Terminal Panel API
**Location**: `js/ui/terminalPanel.js`

```

const terminalPanel = ide.terminalPanel;

// New terminal
terminalPanel.newTerminal();

// Split terminal
terminalPanel.splitTerminal();

// Change shell
terminalPanel.changeShell('zsh');

```

### Server API Endpoints

#### Execute Command

```

POST /api/terminal/execute
{
  "command": "dir",
  "shell": "powershell"
}

```

#### Get Terminal Info

```

GET /api/terminal

```

## All IDE Features Accessible

### File Operations

```

// Open file
await ide.openFile('path/to/file.js');

// Save file
await ide.saveCurrentFile();

// Save all files
await ide.saveAllFiles();

// Create new file
ide.createNewFile();

// Close file
ide.closeCurrentFile();

```

### Editor Operations

```

// Get active editor
const editor = ide.editorManager.getActiveEditor();

// Format document
ide.formatDocument();

// Go to line
ide.goToLine(42);

```

### Search Operations

```

// Show search
ide.showSearch();

// Search in files
await ide.searchManager.searchInFiles('query', { regex: true });

// Replace in files
await ide.searchManager.replaceInFiles('old', 'new');

```

### Git Operations

```

// Get status
await ide.gitManager.getStatus();

// Stage file
await ide.gitManager.stage('file.js');

// Commit
await ide.gitManager.commit('message', 'author');

// Get branches
await ide.gitManager.getBranches();

```

### AI Operations

```

// Explain code
await ide.explainSelectedCode();

// Optimize code
await ide.optimizeSelectedCode();

// Generate tests
await ide.generateTests();

```

### Layout Operations

```

// Toggle sidebar
ide.toggleSidebar();

// Toggle terminal
ide.toggleTerminal();

// Switch panel
ide.layoutManager.switchSidebarPanel('git');

```

## Copilot Self-Management

### Access Manager

```

const CopilotSelfManager = require('../../ai-copilot-platform/copilot_self_manager.js');
const manager = new CopilotSelfManager();

```

### View Resources

```

const resources = manager.getAvailableResources();
// Returns: coreFiles, testFiles, configFiles, etc.

```

### Update Files

```

// Update any file
manager.updateSelfFile('js/core/terminalManager.js', newContent);

// Update rules
manager.updateRule('TERMINAL-RULES.md', ruleContent);

```

### Reset Environment

```

manager.resetEnvironment();

```

### Restart Process

```

manager.restartProcess('server/basic-server.js');

```

## Session Indexer

### Scan Project

```

const SessionIndexer = require('../../session_indexer.js');
const indexer = new SessionIndexer();
const index = indexer.scanProject();

```

### Get Existing Files

```

const existing = indexer.getExisting();
// Returns: ideFiles, serverFiles, webFiles, aiFiles, configFiles

```

## Global Access

### From Browser Console

```

// Access IDE
window.ide

// Access managers
window.ide.terminalManager
window.ide.fileManager
window.ide.editorManager
window.ide.gitManager
window.ide.searchManager
window.ide.debugManager

```

### From Node.js

```

// Access copilot manager
const manager = require('./ai-copilot-platform/copilot_self_manager.js');

// Access session indexer
const indexer = require('./session_indexer.js');

```

## File Locations

### Terminal Files

- `js/core/terminalManager.js` - Core terminal logic

- `js/ui/terminalPanel.js` - Terminal UI

- `css/terminal.css` - Terminal styling

### IDE Files

- `js/ide.js` - Main IDE class

- `js/core/editorManager.js` - Editor management

- `js/core/fileManager.js` - File operations

- `js/core/gitManager.js` - Git operations

- `js/core/searchManager.js` - Search operations

- `js/core/debugManager.js` - Debug operations

### Server Files

- `server/basic-server.js` - API server

### Management Files

- `ai-copilot-platform/copilot_self_manager.js` - Self-management

- `session_indexer.js` - File indexing

## Quick Commands

### Terminal

```

// Create PowerShell terminal
ide.terminalManager.createTerminal('powershell');

// Execute command
fetch('/api/terminal/execute', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ command: 'dir', shell: 'powershell' })
});

```

### File Operations

```

// Open file
await ide.openFile('d:\\test.js');

// Save file
await ide.saveCurrentFile();

```

### Search

```

// Search
await ide.searchManager.searchInFiles('TODO');

// Replace
await ide.searchManager.replaceInFiles('old', 'new');

```

## All Features Available

Copilots have full access to:

- Terminal management (create, split, close, shell selection)

- File operations (open, save, create, delete)

- Editor operations (format, go to line, selection)

- Search and replace

- Git operations

- Debug operations

- AI operations

- Layout management

- Self-management (update files, rules, restart)

- Session indexing

No restrictions. Full control.
