class LayoutManager {
    constructor(ide) {
        this.ide = ide;
        this.panels = {
            sidebar: true,
            terminal: true,
            rightPanel: false
        };
    }

    initialize() {
        this.createLayout();
        this.setupResizers();
    }

    createLayout() {
        const app = document.getElementById('app');
        if (!app) return;

        app.innerHTML = `
            <div class="ide-layout">
                <div class="ide-header">
                    <div class="header-left">
                        <button id="toggle-sidebar" class="header-btn">☰</button>
                        <span class="app-title">Amazon Q IDE</span>
                    </div>
                    <div class="header-center">
                        <div id="tab-bar"></div>
                    </div>
                    <div class="header-right">
                        <button id="show-command-palette" class="header-btn">⌘</button>
                        <button id="toggle-ai-chat" class="header-btn">AI</button>
                    </div>
                </div>

                <div class="ide-sidebar" id="sidebar">
                    <div class="sidebar-tabs">
                        <button class="sidebar-tab active" data-panel="files">Files</button>
                        <button class="sidebar-tab" data-panel="search">Search</button>
                        <button class="sidebar-tab" data-panel="git">Git</button>
                        <button class="sidebar-tab" data-panel="debug">Debug</button>
                    </div>
                    <div class="sidebar-content">
                        <div id="files-panel" class="sidebar-panel active"></div>
                        <div id="search-panel" class="sidebar-panel"></div>
                        <div id="git-panel" class="sidebar-panel"></div>
                        <div id="debug-panel" class="sidebar-panel"></div>
                    </div>
                </div>

                <div class="ide-main" id="main-container">
                    <div class="editor-group" id="editor-group-1">
                        <div id="editor-container"></div>
                    </div>
                </div>

                <div class="ide-footer" id="footer">
                    <div class="footer-tabs">
                        <button class="footer-tab active" data-panel="terminal">Terminal</button>
                        <button class="footer-tab" data-panel="output">Output</button>
                        <button class="footer-tab" data-panel="problems">Problems</button>
                    </div>
                    <div class="footer-content">
                        <div id="terminal-panel" class="footer-panel active"></div>
                        <div id="output-panel" class="footer-panel"></div>
                        <div id="problems-panel" class="footer-panel"></div>
                    </div>
                </div>
            </div>
        `;

        this.attachLayoutEvents();
    }

    attachLayoutEvents() {
        document.getElementById('toggle-sidebar')?.addEventListener('click', () => this.toggleSidebar());
        document.getElementById('show-command-palette')?.addEventListener('click', () => this.ide.commandPalette?.show());
        document.getElementById('toggle-ai-chat')?.addEventListener('click', () => this.toggleAIChat());

        document.querySelectorAll('.sidebar-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchSidebarPanel(tab.dataset.panel));
        });

        document.querySelectorAll('.footer-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchFooterPanel(tab.dataset.panel));
        });
    }

    setupResizers() {
        const sidebar = document.getElementById('sidebar');
        const footer = document.getElementById('footer');

        this.createResizer(sidebar, 'right', (delta) => {
            const width = sidebar.offsetWidth + delta;
            sidebar.style.width = Math.max(200, Math.min(600, width)) + 'px';
        });

        this.createResizer(footer, 'top', (delta) => {
            const height = footer.offsetHeight - delta;
            footer.style.height = Math.max(100, Math.min(500, height)) + 'px';
        });
    }

    createResizer(element, direction, onResize) {
        const resizer = document.createElement('div');
        resizer.className = `resizer resizer-${direction}`;
        element.appendChild(resizer);

        let startPos = 0;
        let startSize = 0;

        resizer.addEventListener('mousedown', (e) => {
            startPos = direction === 'right' ? e.clientX : e.clientY;
            startSize = direction === 'right' ? element.offsetWidth : element.offsetHeight;

            const onMouseMove = (e) => {
                const delta = (direction === 'right' ? e.clientX : e.clientY) - startPos;
                onResize(delta);
            };

            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            this.panels.sidebar = !this.panels.sidebar;
            sidebar.style.display = this.panels.sidebar ? 'block' : 'none';
        }
    }

    toggleTerminal() {
        const footer = document.getElementById('footer');
        if (footer) {
            this.panels.terminal = !this.panels.terminal;
            footer.style.display = this.panels.terminal ? 'block' : 'none';
        }
    }

    toggleAIChat() {
        this.ide.showInfo('AI Chat panel coming soon');
    }

    splitEditorVertical() {
        const main = document.getElementById('main-container');
        if (!main) return;

        const groups = main.querySelectorAll('.editor-group');
        if (groups.length >= 2) return;

        main.style.display = 'flex';
        main.style.flexDirection = 'row';

        const group2 = document.createElement('div');
        group2.className = 'editor-group';
        group2.id = 'editor-group-2';
        group2.innerHTML = '<div id="editor-container-2"></div>';
        main.appendChild(group2);

        groups[0].style.width = '50%';
        group2.style.width = '50%';

        this.createResizer(groups[0], 'right', (delta) => {
            const width1 = groups[0].offsetWidth + delta;
            const width2 = group2.offsetWidth - delta;
            groups[0].style.width = width1 + 'px';
            group2.style.width = width2 + 'px';
        });
    }

    closeSplitEditor() {
        const main = document.getElementById('main-container');
        const group2 = document.getElementById('editor-group-2');
        if (group2) {
            group2.remove();
            main.style.display = 'block';
            const group1 = document.getElementById('editor-group-1');
            if (group1) group1.style.width = '100%';
        }
    }

    switchSidebarPanel(panelName) {
        document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));

        document.querySelector(`[data-panel="${panelName}"]`)?.classList.add('active');
        document.getElementById(`${panelName}-panel`)?.classList.add('active');
    }

    switchFooterPanel(panelName) {
        document.querySelectorAll('.footer-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.footer-panel').forEach(p => p.classList.remove('active'));

        document.querySelector(`.footer-tab[data-panel="${panelName}"]`)?.classList.add('active');
        document.getElementById(`${panelName}-panel`)?.classList.add('active');
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = LayoutManager;
}
