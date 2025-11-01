class AutoFormatter {
    constructor(ide) {
        this.ide = ide;
        this.initialize();
    }

    initialize() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'F') {
                if (!e.target.closest('.search-panel')) {
                    e.preventDefault();
                    this.formatCurrentFile();
                }
            }
        });
        
        if (this.ide.editor) {
            this.ide.editor.on('beforeChange', (cm, change) => {
                if (change.origin === 'paste') {
                    setTimeout(() => this.formatCurrentFile(), 100);
                }
            });
        }
    }

    formatCurrentFile() {
        if (!this.ide.editor) return;
        
        const code = this.ide.editor.getValue();
        const language = this.detectLanguage();
        
        const formatted = this.format(code, language);
        
        if (formatted !== code) {
            this.ide.editor.setValue(formatted);
            this.ide.showSuccess('Code formatted');
        }
    }

    detectLanguage() {
        if (!this.ide.activeTab) return 'javascript';
        
        const tabData = this.ide.openTabs.get(this.ide.activeTab);
        if (!tabData) return 'javascript';
        
        const ext = tabData.filePath.split('.').pop();
        return ext === 'py' ? 'python' : ext === 'html' ? 'html' : 'javascript';
    }

    format(code, language) {
        switch (language) {
            case 'javascript':
                return this.formatJavaScript(code);
            case 'python':
                return this.formatPython(code);
            case 'html':
                return this.formatHTML(code);
            default:
                return code;
        }
    }

    formatJavaScript(code) {
        return code
            .replace(/\s*{\s*/g, ' {\n')
            .replace(/\s*}\s*/g, '\n}\n')
            .replace(/;\s*/g, ';\n')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line)
            .join('\n');
    }

    formatPython(code) {
        return code
            .split('\n')
            .map(line => line.trimEnd())
            .join('\n');
    }

    formatHTML(code) {
        let indent = 0;
        return code
            .replace(/>\s*</g, '>\n<')
            .split('\n')
            .map(line => {
                const trimmed = line.trim();
                if (trimmed.startsWith('</')) indent--;
                const formatted = '  '.repeat(Math.max(0, indent)) + trimmed;
                if (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>')) {
                    indent++;
                }
                return formatted;
            })
            .join('\n');
    }
}
