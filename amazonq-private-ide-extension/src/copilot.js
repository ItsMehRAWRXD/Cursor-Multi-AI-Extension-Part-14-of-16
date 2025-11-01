const BaseService = require('./core/BaseService');

class AmazonQCoPilot extends BaseService {
    constructor(dependencies) {
        super(dependencies);
        this.ide = dependencies.ide;
        this.amazonQService = dependencies.amazonQService;
        this.enabled = true;
    }

    async provideInlineCompletions(document, position, context) {
        if (!this.enabled) return [];

        try {
            const linePrefix = document.lineAt(position).text.substr(0, position.character);
            if (linePrefix.trim().length < 3) return [];

            const codeContext = this.getDocumentContext(document, position);
            const suggestion = await this.amazonQService.ask(
                `Complete this code: ${linePrefix}`,
                codeContext
            );

            return [{
                text: suggestion,
                range: new this.ide.Range(position, position)
            }];
        } catch (error) {
            this.log('error', 'Inline completion failed', { error: error.message });
            return [];
        }
    }

    getDocumentContext(document, position) {
        const startLine = Math.max(0, position.line - 10);
        const endLine = Math.min(document.lineCount, position.line + 5);
        const contextRange = new this.ide.Range(startLine, 0, endLine, 0);
        
        return {
            code: document.getText(contextRange),
            language: document.languageId,
            filePath: document.fileName
        };
    }

    enable() {
        this.enabled = true;
    }

    disable() {
        this.enabled = false;
Absolutely! Let's create a powerful Amazon Q-powered IDE that beats Cursor and VS Code. I'll build a modern, web-based IDE with native Amazon Q integration.

1. Project Structure
amazonq-ide/
├── index.html
├── css/
│   ├── main.css
│   ├── themes.css
│   └── components.css
├── js/
│   ├── core/
│   │   ├── editor.js
│   │   ├── fileManager.js
│   │   └── projectManager.js
│   ├── ai/
│   │   ├── amazonq.js
│   │   ├── copilot.js
│   │   └── chatInterface.js
│   ├── ui/
│   │   ├── sidebar.js
│   │   ├── statusbar.js
│   │   └── panels.js
│   └── main.js
├── server/
│   ├── server.js
│   ├── ai-service.js
│   └── file-service.js
└── package.json

2. Main HTML Structure
Create index.html:

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Amazon Q IDE - Next Generation Development Environment</title>
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/themes.css">
    <link rel="stylesheet" href="css/components.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/codemirror.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/theme/material-darker.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div id="ide-container">
        <!-- Title Bar -->
        <div id="title-bar">
            <div class="title-bar-left">
                <div class="logo">
                    <i class="fab fa-aws"></i>
                    <span>Amazon Q IDE</span>
                </div>
                <div class="window-controls">
                    <button class="control-btn minimize"><i class="fas fa-minus"></i></button>
                    <button class="control-btn maximize"><i class="fas fa-square"></i></button>
                    <button class="control-btn close"><i class="fas fa-times"></i></button>
                </div>
            </div>
            <div class="title-bar-center">
                <div class="project-name" id="project-name">My AWS Project</div>
            </div>
            <div class="title-bar-right">
                <div class="ai-status" id="ai-status">
                    <i class="fas fa-robot"></i>
                    <span>Amazon Q Ready</span>
                </div>
            </div>
        </div>

        <!-- Menu Bar -->
        <div id="menu-bar">
            <div class="menu-item" data-menu="file">File</div>
            <div class="menu-item" data-menu="edit">Edit</div>
            <div class="menu-item" data-menu="view">View</div>
            <div class="menu-item" data-menu="ai">Amazon Q</div>
            <div class="menu-item" data-menu="terminal">Terminal</div>
            <div class="menu-item" data-menu="help">Help</div>
        </div>

        <!-- Main Content Area -->
        <div id="main-content">
            <!-- Sidebar -->
            <div id="sidebar">
                <div class="sidebar-tabs">
                    <button class="sidebar-tab active" data-tab="explorer">
                        <i class="fas fa-folder"></i>
                    </button>
                    <button class="sidebar-tab" data-tab="search">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="sidebar-tab" data-tab="git">
                        <i class="fab fa-git-alt"></i>
                    </button>
                    <button class="sidebar-tab" data-tab="amazonq">
                        <i class="fas fa-robot"></i>
                    </button>
                    <button class="sidebar-tab" data-tab="extensions">
                        <i class="fas fa-puzzle-piece"></i>
                    </button>
                </div>

                <div class="sidebar-content">
                    <!-- File Explorer -->
                    <div id="explorer-panel" class="sidebar-panel active">
                        <div class="panel-header">
                            <h3>Explorer</h3>
                            <div class="panel-actions">
                                <button class="action-btn" id="new-file"><i class="fas fa-file-plus"></i></button>
                                <button class="action-btn" id="new-folder"><i class="fas fa-folder-plus"></i></button>
                                <button class="action-btn" id="refresh-explorer"><i class="fas fa-sync"></i></button>
                            </div>
                        </div>
                        <div id="file-tree" class="file-tree"></div>
                    </div>

                    <!-- Amazon Q Panel -->
                    <div id="amazonq-panel" class="sidebar-panel">
                        <div class="panel-header">
                            <h3>Amazon Q Assistant</h3>
                            <div class="panel-actions">
                                <button class="action-btn" id="new-chat"><i class="fas fa-plus"></i></button>
                                <button class="action-btn" id="clear-chat"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                        
                        <div class="ai-quick-actions">
                            <button class="quick-action" data-action="explain">
                                <i class="fas fa-lightbulb"></i>
                                Explain Code
                            </button>
                            <button class="quick-action" data-action="optimize">
                                <i class="fas fa-rocket"></i>
                                Optimize
                            </button>
                            <button class="quick-action" data-action="debug">
                                <i class="fas fa-bug"></i>
                                Debug
                            </button>
                            <button class="quick-action" data-action="test">
                                <i class="fas fa-vial"></i>
                                Generate Tests
                            </button>
                        </div>

                        <div id="ai-chat-container">
                            <div id="ai-messages" class="ai-messages"></div>
                            <div class="ai-input-container">
                                <textarea id="ai-input" placeholder="Ask Amazon Q anything about your code..."></textarea>
                                <button id="ai-send"><i class="fas fa-paper-plane"></i></button>
                            </div>
                        </div>
                    </div>

                    <!-- Search Panel -->
                    <div id="search-panel" class="sidebar-panel">
                        <div class="panel-header">
                            <h3>Search</h3>
                        </div>
                        <div class="search-container">
                            <input type="text" id="search-input" placeholder="Search in files...">
                            <div id="search-results"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Editor Area -->
            <div id="editor-area">
                <div id="tab-bar">
                    <div class="tab-container" id="tab-container"></div>
                    <div class="tab-actions">
                        <button class="tab-action" id="split-editor"><i class="fas fa-columns"></i></button>
                        <button class="tab-action" id="close-all"><i class="fas fa-times-circle"></i></button>
                    </div>
                </div>

                <div id="editor-container">
                    <div id="welcome-screen" class="welcome-screen">
                        <div class="welcome-content">
                            <div class="welcome-logo">
                                <i class="fab fa-aws"></i>
                                <h1>Amazon Q IDE</h1>
                                <p>The AI-powered development environment</p>
                            </div>
                            
                            <div class="welcome-actions">
                                <button class="welcome-btn primary" id="open-folder">
                                    <i class="fas fa-folder-open"></i>
                                    Open Folder
                                </button>
                                <button class="welcome-btn" id="new-project">
                                    <i class="fas fa-plus"></i>
                                    New Project
                                </button>
                                <button class="welcome-btn" id="clone-repo">
                                    <i class="fab fa-git-alt"></i>
                                    Clone Repository
                                </button>
                            </div>

                            <div class="welcome-recent">
                                <h3>Recent Projects</h3>
                                <div id="recent-projects"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Code Editor -->
                    <div id="code-editor" class="code-editor hidden"></div>
                    
                    <!-- AI Suggestions Overlay -->
                    <div id="ai-suggestions" class="ai-suggestions hidden">
                        <div class="suggestion-content">
                            <div class="suggestion-header">
                                <i class="fas fa-robot"></i>
                                <span>Amazon Q Suggestion</span>
                                <button class="close-suggestion"><i class="fas fa-times"></i></button>
                            </div>
                            <div class="suggestion-body"></div>
                            <div class="suggestion-actions">
                                <button class="suggestion-btn accept">Accept</button>
                                <button class="suggestion-btn reject">Reject</button>
                                <button class="suggestion-btn modify">Modify</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Panel (Optional) -->
            <div id="right-panel" class="hidden">
                <div class="panel-header">
                    <h3>AI Insights</h3>
                </div>
                <div id="ai-insights" class="ai-insights">
                    <div class="insight-card">
                        <h4>Code Quality</h4>
                        <div class="quality-score">A+</div>
                    </div>
                    <div class="insight-card">
                        <h4>Performance</h4>
                        <div class="performance-tips"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom Panel -->
        <div id="bottom-panel">
            <div class="panel-tabs">
                <button class="panel-tab active" data-panel="terminal">Terminal</button>
                <button class="panel-tab" data-panel="output">Output</button>
                <button class="panel-tab" data-panel="problems">Problems</button>
                <button class="panel-tab" data-panel="debug">Debug Console</button>
            </div>
            
            <div class="panel-content">
                <div id="terminal-panel" class="bottom-panel-content active">
                    <div id="terminal"></div>
                </div>
                <div id="output-panel" class="bottom-panel-content">
                    <div id="output-content"></div>
                </div>
                <div id="problems-panel" class="bottom-panel-content">
                    <div id="problems-content"></div>
                </div>
            </div>
        </div>

        <!-- Status Bar -->
        <div id="status-bar">
            <div class="status-left">
                <span class="status-item" id="git-branch">
                    <i class="fab fa-git-alt"></i>
                    main
                </span>
                <span class="status-item" id="file-encoding">UTF-8</span>
                <span class="status-item" id="line-ending">LF</span>
            </div>
            
            <div class="status-center">
                <span class="status-item" id="cursor-position">Ln 1, Col 1</span>
            </div>
            
            <div class="status-right">
                <span class="status-item" id="language-mode">JavaScript</span>
                <span class="status-item ai-status-indicator" id="ai-indicator">
                    <i class="fas fa-robot"></i>
                    <span class="ai-status-text">Ready</span>
                </span>
                <span class="status-item" id="notifications">
                    <i class="fas fa-bell"></i>
                </span>
            </div>
        </div>
    </div>

    <!-- Context Menus -->
    <div id="context-menu" class="context-menu hidden">
        <div class="context-item" data-action="cut">Cut</div>
        <div class="context-item" data-action="copy">Copy</div>
        <div class="context-item" data-action="paste">Paste</div>
        <div class="context-separator"></div>
        <div class="context-item" data-action="ai-explain">
            <i class="fas fa-robot"></i>
            Ask Amazon Q to Explain
        </div>
        <div class="context-item" data-action="ai-optimize">
            <i class="fas fa-rocket"></i>
            Optimize with Amazon Q
        </div>
    </div>

    <!-- Scripts -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/codemirror.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/mode/javascript/javascript.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/mode/python/python.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/mode/xml/xml.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/mode/css/css.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/addon/hint/show-hint.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.2/addon/hint/javascript-hint.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xterm/4.19.0/xterm.min.js"></script>
    
    <script src="js/core/editor.js"></script>
    <script src="js/core/fileManager.js"></script>
    <script src="js/ai/amazonq.js"></script>
    <script src="js/ai/copilot.js"></script>
    <script src="js/ui/sidebar.js"></script>
    <script src="js/ui/statusbar.js"></script>
    <script src="js/main.js"></script>
</body>
</html>

3. Main CSS Styling
Create css/main.css:

/* Reset and Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #1e1e1e;
    color: #cccccc;
    overflow: hidden;
    height: 100vh;
}

#ide-container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    background: #1e1e1e;
}

/* Title Bar */
#title-bar {
    height: 35px;
    background: #2d2d30;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px;
    border-bottom: 1px solid #3e3e42;
    -webkit-app-region: drag;
}

.title-bar-left {
    display: flex;
    align-items: center;
    gap: 15px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    color: #ff9900;
}

.logo i {
    font-size: 18px;
}

.window-controls {
    display: flex;
    gap: 5px;
    -webkit-app-region: no-drag;
}

.control-btn {
    width: 25px;
    height: 25px;
    border: none;
    background: transparent;
    color: #cccccc;
    cursor: pointer;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.control-btn:hover {
    background: #404040;
}

.control-btn.close:hover {
    background: #e74c3c;
    color: white;
}

.title-bar-center {
    flex: 1;
    text-align: center;
    font-size: 13px;
    color: #cccccc;
}

.ai-status {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: #4CAF50;
}

/* Menu Bar */
#menu-bar {
    height: 30px;
    background: #2d2d30;
    display: flex;
    align-items: center;
    padding: 0 10px;
    border-bottom: 1px solid #3e3e42;
}

.menu-item {
    padding: 5px 12px;
    cursor: pointer;
    font-size: 13px;
    border-radius: 3px;
    transition: background 0.2s;
}

.menu-item:hover {
    background: #404040;
}

/* Main Content */
#main-content {
    flex: 1;
    display: flex;
    overflow: hidden;
}

/* Sidebar */
#sidebar {
    width: 300px;
    background: #252526;
    border-right: 1px solid #3e3e42;
    display: flex;
    flex-direction: column;
}

.sidebar-tabs {
    display: flex;
    background: #2d2d30;
    border-bottom: 1px solid #3e3e42;
}

.sidebar-tab {
    width: 50px;
    height: 40px;
    border: none;
    background: transparent;
    color: #cccccc;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 2px solid transparent;
    transition: all 0.2s;
}

.sidebar-tab:hover {
    background: #404040;
}

.sidebar-tab.active {
    border-bottom-color: #ff9900;
    color: #ff9900;
}

.sidebar-content {
    flex: 1;
    overflow: hidden;
}

.sidebar-panel {
    height: 100%;
    display: none;
    flex-direction: column;
}

.sidebar-panel.active {
    display: flex;
}

.panel-header {
    padding: 10px 15px;
    background: #2d2d30;
    border-bottom: 1px solid #3e3e42;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.panel-header h3 {
    font-size: 13px;
    font-weight: 600;
    color: #cccccc;
}

.panel-actions {
    display: flex;
    gap: 5px;
}

.action-btn {
    width: 24px;
    height: 24px;
    border: none;
    background: transparent;
    color: #cccccc;
    cursor: pointer;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.action-btn:hover {
    background: #404040;
}

/* File Tree */
.file-tree {
    flex: 1;
    overflow-y: auto;
    padding: 5px;
}

.file-item {
    display: flex;
    align-items: center;
    padding: 4px 8px;
    cursor: pointer;
    border-radius: 3px;
    font-size: 13px;
    gap: 8px;
}

.file-item:hover {
    background: #2a2d2e;
}

.file-item.selected {
    background: #094771;
}

.file-item.folder {
    font-weight: 500;
}

.file-item i {
    width: 16px;
    text-align: center;
}

/* Amazon Q Panel */
.ai-quick-actions {
    padding: 10px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    border-bottom: 1px solid #3e3e42;
}

.quick-action {
    padding: 8px;
    border: 1px solid #3e3e42;
    background: #2d2d30;
    color: #cccccc;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    transition: all 0.2s;
}

.quick-action:hover {
    background: #404040;
    border-color: #ff9900;
}

#ai-chat-container {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.ai-messages {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
}

.ai-message {
    margin-bottom: 15px;
    padding: 10px;
    border-radius: 8px;
    font-size: 13px;
    line-height: 1.4;
}

.ai-message.user {
    background: #094771;
    margin-left: 20px;
}

.ai-message.assistant {
    background: #2d2d30;
    border-left: 3px solid #ff9900;
}

.ai-message.system {
    background: #1a1a1a;
    font-style: italic;
    color: #888;
}

.ai-input-container {
    padding: 10px;
    border-top: 1px solid #3e3e42;
    display: flex;
    gap: 8px;
}

#ai-input {
    flex: 1;
    background: #1e1e1e;
    border: 1px solid #3e3e42;
    color: #cccccc;
    padding: 8px;
    border-radius: 4px;
    resize: vertical;
    min-height: 60px;
    font-family: inherit;
}

#ai-input:focus {
    outline: none;
    border-color: #ff9900;
}

#ai-send {
    width: 40px;
    height: 40px;
    background: #ff9900;
    border: none;
    color: white;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

#ai-send:hover {
    background: #e68a00;
}

/* Editor Area */
#editor-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: #1e1e1e;
}

#tab-bar {
    height: 35px;
    background: #2d2d30;
    border-bottom: 1px solid #3e3e42;
    display: flex;
    align-items: center;
    justify-content: space-between;
    overflow-x: auto;
}

.tab-container {
    display: flex;
    flex: 1;
    overflow-x: auto;
}

.tab {
    display: flex;
    align-items: center;
    padding: 0 15px;
    height: 35px;
    background: #2d2d30;
    border-right: 1px solid #3e3e42;
    cursor: pointer;
    font-size: 13px;
    gap: 8px;
    min-width: 120px;
    position: relative;
}

.tab:hover {
    background: #404040;
}

.tab.active {
    background: #1e1e1e;
    border-bottom: 2px solid #ff9900;
}

.tab-close {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: transparent;
    border: none;
    color: #cccccc;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
}

.tab-close:hover {
    background: #e74c3c;
    color: white;
}

.tab-actions {
    display: flex;
    gap: 5px;
    padding: 0 10px;
}

.tab-action {
    width: 24px;
    height: 24px;
    border: none;
    background: transparent;
    color: #cccccc;
    cursor: pointer;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tab-action:hover {
    background: #404040;
}

#editor-container {
    flex: 1;
    position: relative;
    overflow: hidden;
}

/* Welcome Screen */
.welcome-screen {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background: #1e1e1e;
}

.welcome-content {
    text-align: center;
    max-width: 600px;
    padding: 40px;
}

.welcome-logo {
    margin-bottom: 40px;
}

.welcome-logo i {
    font-size: 64px;
    color: #ff9900;
    margin-bottom: 20px;
}

.welcome-logo h1 {
    font-size: 32px;
    margin-bottom: 10px;
    color: #ffffff;
}

.welcome-logo p {
    font-size: 16px;
    color: #888;
}

.welcome-actions {
    display: flex;
    gap: 15px;
    justify-content: center;
    margin-bottom: 40px;
}

.welcome-btn {
    padding: 12px 24px;
    border: 1px solid #3e3e42;
    background: #2d2d30;
    color: #cccccc;
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    transition: all 0.2s;
}

.welcome-btn:hover {
    background: #404040;
    border-color: #ff9900;
}

.welcome-btn.primary {
    background: #ff9900;
    color: white;
    border-color: #ff9900;
}

.welcome-btn.primary:hover {
    background: #e68a00;
}

.welcome-recent h3 {
    margin-bottom: 15px;
    color: #cccccc;
}

/* Code Editor */
.code-editor {
    height: 100%;
}

.CodeMirror {
    height: 100%;
    font-family: 'Fira Code', 'Consolas', monospace;
    font-size: 14px;
    line-height: 1.5;
}

/* AI Suggestions */
.ai-suggestions {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #2d2d30;
    border: 1px solid #ff9900;
    border-radius: 8px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
    max-width: 500px;
    z-index: 1000;
}

.suggestion-content {
    padding: 20px;
}

.suggestion-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
    color: #ff9900;
    font-weight: 600;
}

.close-suggestion {
    margin-left: auto;
    background: transparent;
    border: none;
    color: #cccccc;
    cursor: pointer;
    padding: 5px;
}

.suggestion-body {
    margin-bottom: 20px;
    line-height: 1.5;
}

.suggestion-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
}

.suggestion-btn {
    padding: 8px 16px;
    border: 1px solid #3e3e42;
    background: #2d2d30;
    color: #cccccc;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
}

.suggestion-btn.accept {
    background: #4CAF50;
    border-color: #4CAF50;
    color: white;
}

.suggestion-btn:hover {
    background: #404040;
}

.suggestion-btn.accept:hover {
    background: #45a049;
}

/* Bottom Panel */
#bottom-panel {
    height: 200px;
    background: #252526;
    border-top: 1px solid #3e3e42;
    display: flex;
    flex-direction: column;
}

.panel-tabs {
    display: flex;
    background: #2d2d30;
    border-bottom: 1px solid #3e3e42;
}

.panel-tab {
    padding: 8px 16px;
    border: none;
    background: transparent;
    color: #cccccc;
    cursor: pointer;
    font-size: 13px;
    border-bottom: 2px solid transparent;
}

.panel-tab:hover {
    background: #404040;
}

.panel-tab.active {
    border-bottom-color: #ff9900;
    color: #ff9900;
}

.panel-content {
    flex: 1;
    overflow: hidden;
}

.bottom-panel-content {
    height: 100%;
    display: none;
    padding: 10px;
    overflow-y: auto;
}

.bottom-panel-content.active {
    display: block;
}

/* Terminal */
#terminal {
    height: 100%;
    background: #000;
}

/* Status Bar */
#status-bar {
    height: 25px;
    background: #007ACC;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px;
    font-size: 12px;
    color: white;
}

.status-left,
.status-center,
.status-right {
    display: flex;
    align-items: center;
    gap: 15px;
}

.status-item {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    padding: 2px 6px;
    border-radius: 3px;
}

.status-item:hover {
    background: rgba(255, 255, 255, 0.1);
}

.ai-status-indicator {
    background: #4CAF50;
    color: white;
    font-weight: 500;
}

/* Context Menu */
.context-menu {
    position: fixed;
    background: #2d2d30;
    border: 1px solid #3e3e42;
    border-radius: 4px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    min-width: 180px;
}

.context-item {
    padding: 8px 12px;
    cursor: pointer;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.context-item:hover {
    background: #404040;
}

.context-separator {
    height: 1px;
    background: #3e3e42;
    margin: 4px 0;
}

/* Utility Classes */
.hidden {
    display: none !important;
}

.flex {
    display: flex;
}

.flex-1 {
    flex: 1;
}

.text-center {
    text-align: center;
}

/* Scrollbars */
::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

::-webkit-scrollbar-track {
    background: #1e1e1e;
}

::-webkit-scrollbar-thumb {
    background: #3e3e42;
    border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
    background: #4e4e52;
}

/* Animations */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideIn {
    from { transform: translateY(-10px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

.fade-in {
    animation: fadeIn 0.3s ease-in-out;
}

.slide-in {
    animation: slideIn 0.3s ease-in-out;
}

4. Core JavaScript - Main Application
Create js/main.js:

class AmazonQIDE {
    constructor() {
        this.currentProject = null;
        this.openTabs = new Map();
        this.activeTab = null;
        this.editor = null;
        this.fileManager = null;
        this.amazonQ = null;
        this.copilot = null;
        this.terminal = null;
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Amazon Q IDE...');
        
        // Initialize core components
        this.initializeUI();
        this.initializeEditor();
        this.initializeFileManager();
        this.initializeAmazonQ();
        this.initializeCopilot();
        this.initializeTerminal();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Load user preferences
        this.loadPreferences();
        
        console.log('✅ Amazon Q IDE initialized successfully!');
        this.showWelcomeMessage();
    }

    initializeUI() {
        // Initialize sidebar tabs
        this.setupSidebarTabs();
        
        // Initialize bottom panel tabs
        this.setupBottomPanelTabs();
        
        // Initialize context menus
        this.setupContextMenus();
        
        // Initialize drag and drop
        this.setupDragAndDrop();
    }

    setupSidebarTabs() {
        const tabs = document.querySelectorAll('.sidebar-tab');
        const panels = document.querySelectorAll('.sidebar-panel');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetPanel = tab.dataset.tab;
                
                // Remove active class from all tabs and panels
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding panel
                tab.classList.add('active');
                document.getElementById(`${targetPanel}-panel`).classList.add('active');
            });
        });
    }

    setupBottomPanelTabs() {
        const tabs = document.querySelectorAll('.panel-tab');
        const contents = document.querySelectorAll('.bottom-panel-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetPanel = tab.dataset.panel;
                
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                document.getElementById(`${targetPanel}-panel`).classList.add('active');
            });
        });
    }

    initializeEditor() {
        const editorElement = document.getElementById('code-editor');
        
        this.editor = CodeMirror(editorElement, {
            theme: 'material-darker',
            lineNumbers: true,
            mode: 'javascript',
            autoCloseBrackets: true,
            matchBrackets: true,
            indentUnit: 2,
            tabSize: 2,
            lineWrapping: false,
            foldGutter: true,
            gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
            extraKeys: {
                'Ctrl-Space': 'autocomplete',
                'Ctrl-/': 'toggleComment',
                'Ctrl-D': 'selectNextOccurrence',
                'Ctrl-Shift-K': 'deleteLine',
                'Alt-Up': 'swapLineUp',
                'Alt-Down': 'swapLineDown',
                'Ctrl-Shift-Q': () => this.askAmazonQ(),
                'Ctrl-Shift-E': () => this.explainSelectedCode(),
                'F1': () => this.showCommandPalette()
            }
        });

        // Set up editor event listeners
        this.editor.on('change', (cm, change) => {
            this.onEditorChange(cm, change);
        });

        this.editor.on('cursorActivity', (cm) => {
            this.updateCursorPosition(cm);
        });

        this.editor.on('focus', () => {
            this.onEditorFocus();
        });
    }

    initializeFileManager() {
        this.fileManager = new FileManager(this);
        this.setupFileManagerEvents();
    }

    initializeAmazonQ() {
        this.amazonQ = new AmazonQService(this);
        this.setupAmazonQEvents();
    }

    initializeCopilot() {
        this.copilot = new AmazonQCopilot(this);
        this.copilot.initialize();
    }

    initializeTerminal() {
        const terminalElement = document.getElementById('terminal');
        
        this.terminal = new Terminal({
            theme: {
                background: '#000000',
                foreground: '#ffffff',
                cursor: '#ffffff'
            },
            fontSize: 14,
            fontFamily: 'Fira Code, Consolas, monospace'
        });
        
        this.terminal.open(terminalElement);
        this.terminal.write('Amazon Q IDE Terminal\r\n$ ');
    }

    setupEventListeners() {
        // Welcome screen buttons
        document.getElementById('open-folder').addEventListener('click', () => {
            this.openFolder();
        });

        document.getElementById('new-project').addEventListener('click', () => {
            this.createNewProject();
        });

        document.getElementById('clone-repo').addEventListener('click', () => {
            this.cloneRepository();
        });

        // Menu bar events
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleMenuClick(e.target.dataset.menu);
            });
        });

        // AI quick actions
        document.querySelectorAll('.quick-action').forEach(action => {
            action.addEventListener('click', (e) => {
                this.handleQuickAction(e.target.dataset.action);
            });
        });

        // AI chat
        document.getElementById('ai-send').addEventListener('click', () => {
            this.sendAIMessage();
        });

        document.getElementById('ai-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.sendAIMessage();
            }
        });

        // Window controls
        document.querySelector('.control-btn.minimize').addEventListener('click', () => {
            this.minimizeWindow();
        });

        document.querySelector('.control-btn.maximize').addEventListener('click', () => {
            this.maximizeWindow();
        });

        document.querySelector('.control-btn.close').addEventListener('click', () => {
            this.closeWindow();
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeyboard(e);
        });
    }

    setupContextMenus() {
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.showContextMenu(e.clientX, e.clientY, e.target);
        });

        document.addEventListener('click', () => {
            this.hideContextMenu();
        });
    }

    setupDragAndDrop() {
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        document.addEventListener('drop', (e) => {
            e.preventDefault();
            this.handleFileDrop(e);
        });
    }

    // File Operations
    async openFolder() {
        try {
            // In a real implementation, this would use the File System Access API
            // or Electron's dialog API
            const folderPath = await this.showFolderDialog();
            if (folderPath) {
                await this.fileManager.openFolder(folderPath);
                this.hideWelcomeScreen();
                this.updateProjectName(folderPath);
            }
        } catch (error) {
            this.showError('Failed to open folder: ' + error.message);
        }
    }

    async createNewProject() {
        const projectName = await this.showInputDialog('Project Name', 'Enter project name:');
        if (projectName) {
            await this.fileManager.createProject(projectName);
            this.hideWelcomeScreen();
            this.updateProjectName(projectName);
        }
    }

    async cloneRepository() {
        const repoUrl = await this.showInputDialog('Clone Repository', 'Enter repository URL:');
        if (repoUrl) {
            await this.fileManager.cloneRepository(repoUrl);
            this.hideWelcomeScreen();
        }
    }

    // Editor Operations
    openFile(filePath, content) {
        const fileName = filePath.split('/').pop();
        const tabId = this.generateTabId(filePath);

        // Check if file is already open
        if (this.openTabs.has(tabId)) {
            this.switchToTab(tabId);
            return;
        }

        // Create new tab
        this.createTab(tabId, fileName, filePath);
        
        // Set editor content
        this.editor.setValue(content);
        this.editor.clearHistory();
        
        // Set language mode
        this.setEditorMode(filePath);
        
        // Hide welcome screen
        this.hideWelcomeScreen();
        
        // Update active tab
        this.activeTab = tabId;
        this.openTabs.set(tabId, {
            filePath,
            fileName,
            content,
            modified: false
        });

        // Update status bar
        this.updateStatusBar();
    }

    createTab(tabId, fileName, filePath) {
        const tabContainer = document.getElementById('tab-container');
        
        const tab = document.createElement('div');
        tab.className = 'tab active';
        tab.dataset.tabId = tabId;
        
        tab.innerHTML = `
            <i class="fas fa-file-code"></i>
            <span class="tab-name">${fileName}</span>
            <button class="tab-close" onclick="ide.closeTab('${tabId}')">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        tab.addEventListener('click', (e) => {
            if (!e.target.classList.contains('tab-close')) {
                this.switchToTab(tabId);
            }
        });
        
        tabContainer.appendChild(tab);
        
        // Remove active class from other tabs
        document.querySelectorAll('.tab').forEach(t => {
            if (t !== tab) t.classList.remove('active');
        });
    }

    switchToTab(tabId) {
        const tabData = this.openTabs.get(tabId);
        if (!tabData) return;

        // Update editor content
        this.editor.setValue(tabData.content);
        this.setEditorMode(tabData.filePath);
        
        // Update active tab
        this.activeTab = tabId;
        
        // Update tab UI
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tabId === tabId);
        });
        
        // Update status bar
        this.updateStatusBar();
    }

    closeTab(tabId) {
        const tabData = this.openTabs.get(tabId);
        if (!tabData) return;

        // Check if file is modified
        if (tabData.modified) {
            const save = confirm(`Save changes to ${tabData.fileName}?`);
            if (save) {
                this.saveFile(tabId);
            }
        }

        // Remove tab from DOM
        const tabElement = document.querySelector(`[data-tab-id="${tabId}"]`);
        if (tabElement) {
            tabElement.remove();
        }

        // Remove from open tabs
        this.openTabs.delete(tabId);

        // Switch to another tab or show welcome screen
        if (this.activeTab === tabId) {
            const remainingTabs = Array.from(this.openTabs.keys());
            if (remainingTabs.length > 0) {
                this.switchToTab(remainingTabs[0]);
            } else {
                this.showWelcomeScreen();
                this.activeTab = null;
            }
        }
    }

    // Amazon Q Integration
    async askAmazonQ() {
        const question = await this.showInputDialog('Ask Amazon Q', 'What would you like to know?');
        if (question) {
            await this.amazonQ.sendMessage(question);
        }
    }

    async explainSelectedCode() {
        const selectedText = this.editor.getSelection();
        if (!selectedText) {
            this.showError('Please select some code first');
            return;
        }

        const message = `Please explain this code:\n\n\`\`\`\n${selectedText}\n\`\`\``;
        await this.amazonQ.sendMessage(message);
    }

    async sendAIMessage() {
        const input = document.getElementById('ai-input');
        const message = input.value.trim();
        
        if (!message) return;

        input.value = '';
        await this.amazonQ.sendMessage(message);
    }

    handleQuickAction(action) {
        const selectedText = this.editor.getSelection();
        
        if (!selectedText && ['explain', 'optimize', 'debug', 'test'].includes(action)) {
            this.showError('Please select some code first');
            return;
        }

        switch (action) {
            case 'explain':
                this.explainSelectedCode();
                break;
            case 'optimize':
                this.optimizeCode(selectedText);
                break;
            case 'debug':
                this.debugCode(selectedText);
                break;
            case 'test':
                this.generateTests(selectedText);
                break;
        }
    }

    async optimizeCode(code) {
        const message = `Please optimize this code for better performance and readability:\n\n\`\`\`\n${code}\n\`\`\``;
        await this.amazonQ.sendMessage(message);
    }

    async debugCode(code) {
        const message = `Please help me debug this code and identify potential issues:\n\n\`\`\`\n${code}\n\`\`\``;
        await this.amazonQ.sendMessage(message);
    }

    async generateTests(code) {
        const message = `Please generate comprehensive unit tests for this code:\n\n\`\`\`\n${code}\n\`\`\``;
        await this.amazonQ.sendMessage(message);
    }

    // UI Helper Methods
    hideWelcomeScreen() {
        document.getElementById('welcome-screen').classList.add('hidden');
        document.getElementById('code-editor').classList.remove('hidden');
    }

    showWelcomeScreen() {
        document.getElementById('welcome-screen').classList.remove('hidden');
        document.getElementById('code-editor').classList.add('hidden');
    }

    updateProjectName(name) {
        document.getElementById('project-name').textContent = name;
    }

    updateCursorPosition(cm) {
        const cursor = cm.getCursor();
        document.getElementById('cursor-position').textContent = `Ln ${cursor.line + 1}, Col ${cursor.ch + 1}`;
    }

    updateStatusBar() {
        if (this.activeTab) {
            const tabData = this.openTabs.get(this.activeTab);
            const extension = tabData.filePath.split('.').pop();
            document.getElementById('language-mode').textContent = this.getLanguageName(extension);
        }
    }

    setEditorMode(filePath) {
        const extension = filePath.split('.').pop().toLowerCase();
        const modeMap = {
            'js': 'javascript',
            'ts': 'javascript',
            'py': 'python',
            'html': 'xml',
            'css': 'css',
            'json': 'javascript',
            'md': 'markdown'
        };
        
        const mode = modeMap[extension] || 'text';
        this.editor.setOption('mode', mode);
    }

    getLanguageName(extension) {
        const languageMap = {
            'js': 'JavaScript',
            'ts': 'TypeScript',
            'py': 'Python',
            'html': 'HTML',
            'css': 'CSS',
            'json': 'JSON',
            'md': 'Markdown'
        };
        
        return languageMap[extension] || 'Text';
    }

    // Event Handlers
    onEditorChange(cm, change) {
        if (this.activeTab) {
            const tabData = this.openTabs.get(this.activeTab);
            tabData.content = cm.getValue();
            tabData.modified = true;
            
            // Update tab to show modified state
            const tabElement = document.querySelector(`[data-tab-id="${this.activeTab}"]`);
            if (tabElement && !tabElement.classList.contains('modified')) {
                tabElement.classList.add('modified');
                tabElement.querySelector('.tab-name').textContent += ' •';
            }
        }

        // Trigger copilot suggestions
        if (this.copilot) {
            this.copilot.onTextChange(cm, change);
        }
    }

    onEditorFocus() {
        // Update AI status
        document.getElementById('ai-indicator').querySelector('.ai-status-text').textContent = 'Ready';
    }

    handleMenuClick(menu) {
        switch (menu) {
            case 'file':
                this.showFileMenu();
                break;
            case 'edit':
                this.showEditMenu();
                break;
            case 'view':
                this.showViewMenu();
                break;
            case 'ai':
                this.showAIMenu();
                break;
            case 'terminal':
                this.focusTerminal();
                break;
            case 'help':
                this.showHelpMenu();
                break;
        }
    }

    handleGlobalKeyboard(e) {
        // Global keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'n':
                    e.preventDefault();
                    this.createNewFile();
                    break;
                case 'o':
                    e.preventDefault();
                    this.openFolder();
                    break;
                case 's':
                    e.preventDefault();
                    this.saveCurrentFile();
                    break;
                case 'w':
                    e.preventDefault();
                    if (this.activeTab) {
                        this.closeTab(this.activeTab);
                    }
                    break;
                case '`':
                    e.preventDefault();
                    this.toggleTerminal();
                    break;
            }
        }
    }

    // Utility Methods
    generateTabId(filePath) {
        return btoa(filePath).replace(/[^a-zA-Z0-9]/g, '');
    }

    showError(message) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = 'toast error';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    showSuccess(message) {
        const toast = document.createElement('div');
        toast.className = 'toast success';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    async showInputDialog(title, prompt) {
        return new Promise((resolve) => {
            const result = window.prompt(`${title}\n\n${prompt}`);
            resolve(result);
        });
    }

    async showFolderDialog() {
        // In a real implementation, this would use the File System Access API
        return new Promise((resolve) => {
            const input = document.createElement('input');
            input.type = 'file';
            input.webkitdirectory = true;
            input.onchange = (e) => {
                const files = Array.from(e.target.files);
                if (files.length > 0) {
                    resolve(files[0].webkitRelativePath.split('/')[0]);
                } else {
                    resolve(null);
                }
            };
            input.click();
        });
    }

    showWelcomeMessage() {
        this.showSuccess('Welcome to Amazon Q IDE! 🚀');
    }

    loadPreferences() {
        // Load user preferences from localStorage
        const preferences = JSON.parse(localStorage.getItem('amazonq-ide-preferences') || '{}');
        
        // Apply theme
        if (preferences.theme) {
            document.body.className = preferences.theme;
        }
        
        // Apply other preferences
        if (preferences.fontSize) {
            this.editor.getWrapperElement().style.fontSize = preferences.fontSize + 'px';
        }
    }

    savePreferences() {
        const preferences = {
            theme: document.body.className,
            fontSize: parseInt(this.editor.getWrapperElement().style.fontSize) || 14
        };
        
        localStorage.setItem('amazonq-ide-preferences', JSON.stringify(preferences));
    }
}

// Initialize IDE when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ide = new AmazonQIDE();
});

5. Amazon Q Service Integration
Create js/ai/amazonq.js:

class AmazonQService {
    constructor(ide) {
        this.ide = ide;
        this.client = null;
        this.conversationHistory = [];
        this.isInitialized = false;
        this.initialize();
    }

    async initialize() {
        try {
            // Initialize AWS SDK
            const { BedrockRuntimeClient, InvokeModelCommand } = await import('@aws-sdk/client-bedrock-runtime');
            const { fromNodeProviderChain } = await import('@aws-sdk/credential-providers');
            
            this.client = new BedrockRuntimeClient({
                region: 'us-east-1',
                credentials: fromNodeProviderChain({
                    timeout: 30000,
                    maxRetries: 3
                })
            });

            // Test connection
            await this.testConnection();
            this.isInitialized = true;
            this.updateStatus('Ready', 'success');
            
        } catch (error) {
            console.error('Failed to initialize Amazon Q:', error);
            this.updateStatus('Error', 'error');
            this.showFallbackMessage();
        }
    }

    async testConnection() {
        const testCommand = {
            modelId: 'anthropic.claude-3-haiku-20240307-v1:0',
            contentType: 'application/json',
            accept: 'application/json',
            body: JSON.stringify({
                anthropic_version: "bedrock-2023-05-31",
                max_tokens: 10,
                messages: [{ role: "user", content: "test" }]
            })
        };
        
        const command = new InvokeModelCommand(testCommand);
        await this.client.send(command);
    }

    async sendMessage(message, context = null) {
        if (!this.isInitialized) {
            this.addMessage('system', 'Amazon Q is not initialized. Please check your AWS credentials.');
            return;
        }

        // Add user message to chat
        this.addMessage('user', message);
        this.updateStatus('Thinking...', 'processing');

        try {
            // Prepare context if available
            let fullMessage = message;
            if (context) {
                fullMessage = `Context: ${context}\n\nQuestion: ${message}`;
            }

            // Get current file context if available
            const currentFileContext = this.getCurrentFileContext();
            if (currentFileContext) {
                fullMessage = `Current file: ${currentFileContext.fileName}\nLanguage: ${currentFileContext.language}\n\n${fullMessage}`;
            }

            const command = new InvokeModelCommand({
                modelId: 'anthropic.claude-3-haiku-20240307-v1:0',
                contentType: 'application/json',
                accept: 'application/json',
                body: JSON.stringify({
                    anthropic_version: "bedrock-2023-05-31",
                    max_tokens: 1000,
                    messages: [
                        {
                            role: "user",
                            content: `You are Amazon Q, AWS's AI assistant integrated into an IDE. You help developers with code, AWS services, and best practices. Please provide helpful, accurate responses.

${fullMessage}`
                        }
                    ],
                    temperature: 0.1
                })
            });

            const response = await this.client.send(command);
            const responseBody = JSON.parse(new TextDecoder().decode(response.body));
            const answer = responseBody.content[0].text;

            // Add AI response to chat
            this.addMessage('assistant', answer);
            this.updateStatus('Ready', 'success');

            // Store in conversation history
            this.conversationHistory.push({
                question: message,
                answer: answer,
                timestamp: new Date().toISOString(),
                context: context
            });

        } catch (error) {
            console.error('Amazon Q error:', error);
            this.addMessage('error', `Sorry, I encountered an error: ${error.message}`);
            this.updateStatus('Error', 'error');
        }
    }

    addMessage(sender, content) {
        const messagesContainer = document.getElementById('ai-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}`;
        
        const timestamp = new Date().toLocaleTimeString();
        const senderName = this.getSenderName(sender);
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <span class="sender">${senderName}</span>
                <span class="timestamp">${timestamp}</span>
            </div>
            <div class="message-content">${this.formatMessage(content)}</div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Add animation
        messageDiv.classList.add('fade-in');
    }

    formatMessage(content) {
        // Convert markdown-like formatting to HTML
        return content
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }

    getSenderName(sender) {
        const names = {
            'user': 'You',
            'assistant': 'Amazon Q',
            'system': 'System',
            'error': 'Error'
        };
        return names[sender] || sender;
    }

    getCurrentFileContext() {
        if (!this.ide.activeTab) return null;

        const tabData = this.ide.openTabs.get(this.ide.activeTab);
        if (!tabData) return null;

        const extension = tabData.filePath.split('.').pop();
        return {
            fileName: tabData.fileName,
            language: this.ide.getLanguageName(extension),
            content: tabData.content.substring(0, 1000) // First 1000 chars for context
        };
    }

    updateStatus(text, type) {
        const statusElement = document.getElementById('ai-status');
        const indicatorElement = document.getElementById('ai-indicator');
        
        if (statusElement) {
            statusElement.querySelector('span').textContent = `Amazon Q ${text}`;
        }
        
        if (indicatorElement) {
            indicatorElement.querySelector('.ai-status-text').textContent = text;
            indicatorElement.className = `status-item ai-status-indicator ${type}`;
        }
    }

    showFallbackMessage() {
        this.addMessage('system', `
            Amazon Q is not available. This could be due to:
            
            • AWS credentials not configured
            • No internet connection
            • Bedrock service not accessible
            
            Please check your AWS setup and try again.
        `);
    }

    // Quick action methods
    async explainCode(code, language) {
        const message = `Please explain this ${language} code in detail:

\`\`\`${language}
${code}
\`\`\`

Please explain:
1. What this code does
2. How it works
3. Any potential improvements
4. AWS best practices if applicable`;

        await this.sendMessage(message);
    }

    async optimizeCode(code, language) {
        const message = `Please optimize this ${language} code for better performance, readability,    }
}

module.exports = AmazonQCoPilot;
