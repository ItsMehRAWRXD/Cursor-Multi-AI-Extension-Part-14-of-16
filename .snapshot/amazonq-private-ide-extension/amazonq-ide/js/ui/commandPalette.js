class CommandPalette {
    constructor(ide) {
        this.ide = ide;
        this.commands = new Map();
        this.isVisible = false;
        this.registerDefaultCommands();
    }

    initialize() {
        this.createPalette();
        this.setupKeyboardShortcut();
    }

    createPalette() {
        const palette = document.createElement('div');
        palette.id = 'command-palette';
        palette.className = 'command-palette hidden';
        palette.innerHTML = `
            <div class="palette-container">
                <input type="text" id="palette-input" placeholder="Type a command...">
                <div id="palette-results"></div>
            </div>
        `;
        document.body.appendChild(palette);

        const input = document.getElementById('palette-input');
        input.addEventListener('input', (e) => this.filterCommands(e.target.value));
        input.addEventListener('keydown', (e) => this.handleKeydown(e));

        palette.addEventListener('click', (e) => {
            if (e.target === palette) this.hide();
        });
    }

    setupKeyboardShortcut() {
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
                e.preventDefault();
                this.toggle();
            }
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
            }
        });
    }

    registerDefaultCommands() {
        this.register('File: New File', () => this.ide.createNewFile());
        this.register('File: Open File', () => this.ide.openFileDialog());
        this.register('File: Save', () => this.ide.saveCurrentFile());
        this.register('File: Save All', () => this.ide.saveAllFiles());
        this.register('File: Close', () => this.ide.closeCurrentFile());
        
        this.register('Edit: Find', () => this.ide.showSearch());
        this.register('Edit: Replace', () => this.ide.showReplace());
        this.register('Edit: Format Document', () => this.ide.formatDocument());
        
        this.register('View: Toggle Sidebar', () => this.ide.toggleSidebar());
        this.register('View: Toggle Terminal', () => this.ide.toggleTerminal());
        this.register('View: Toggle Git Panel', () => this.ide.toggleGitPanel());
        
        this.register('Git: Commit', () => this.ide.gitManager?.showCommitDialog());
        this.register('Git: Push', () => this.ide.gitManager?.push());
        this.register('Git: Pull', () => this.ide.gitManager?.pull());
        this.register('Git: Branches', () => this.ide.gitManager?.showBranches());
        
        this.register('Debug: Start Debugging', () => this.ide.debugManager?.startDebug());
        this.register('Debug: Stop Debugging', () => this.ide.debugManager?.stopDebug());
        this.register('Debug: Toggle Breakpoint', () => this.ide.debugManager?.toggleBreakpoint());
        
        this.register('Terminal: New Terminal', () => this.ide.terminalManager?.createTerminal());
        this.register('Terminal: Clear', () => this.ide.terminalManager?.clear());
        
        this.register('AI: Ask Amazon Q', () => this.ide.showAIChat());
        this.register('AI: Explain Code', () => this.ide.explainSelectedCode());
        this.register('AI: Explain Error', () => this.ide.explainError());
        this.register('AI: Optimize Code', () => this.ide.optimizeSelectedCode());
        this.register('AI: Refactor Code', () => this.ide.refactorCode());
        this.register('AI: Generate Tests', () => this.ide.generateTests());
        this.register('AI: Generate Documentation', () => this.ide.generateDocumentation());
        this.register('AI: Improve Code Quality', () => this.ide.improveCodeQuality());
        this.register('AI: AWS Best Practices', () => this.ide.awsBestPractices());
        this.register('AI: Security Review', () => this.ide.securityReview());
    }

    register(name, action) {
        this.commands.set(name.toLowerCase(), { name, action });
    }

    filterCommands(query) {
        const results = document.getElementById('palette-results');
        if (!results) return;

        if (!query) {
            results.innerHTML = '';
            return;
        }

        const filtered = Array.from(this.commands.values())
            .filter(cmd => cmd.name.toLowerCase().includes(query.toLowerCase()))
            .slice(0, 10);

        results.innerHTML = filtered.map((cmd, index) => `
            <div class="palette-item ${index === 0 ? 'selected' : ''}" data-command="${cmd.name}">
                ${cmd.name}
            </div>
        `).join('');

        results.querySelectorAll('.palette-item').forEach(item => {
            item.addEventListener('click', () => this.executeCommand(item.dataset.command));
        });
    }

    handleKeydown(e) {
        const results = document.getElementById('palette-results');
        const selected = results?.querySelector('.selected');

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = selected?.nextElementSibling;
            if (next) {
                selected.classList.remove('selected');
                next.classList.add('selected');
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = selected?.previousElementSibling;
            if (prev) {
                selected.classList.remove('selected');
                prev.classList.add('selected');
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selected) {
                this.executeCommand(selected.dataset.command);
            }
        }
    }

    executeCommand(commandName) {
        const cmd = this.commands.get(commandName.toLowerCase());
        if (cmd) {
            this.hide();
            cmd.action();
        }
    }

    show() {
        const palette = document.getElementById('command-palette');
        if (palette) {
            palette.classList.remove('hidden');
            document.getElementById('palette-input').focus();
            this.isVisible = true;
        }
    }

    hide() {
        const palette = document.getElementById('command-palette');
        if (palette) {
            palette.classList.add('hidden');
            document.getElementById('palette-input').value = '';
            document.getElementById('palette-results').innerHTML = '';
            this.isVisible = false;
        }
    }

    toggle() {
        if (this.isVisible) {
            this.hide();
        } else {
            this.show();
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CommandPalette;
}
