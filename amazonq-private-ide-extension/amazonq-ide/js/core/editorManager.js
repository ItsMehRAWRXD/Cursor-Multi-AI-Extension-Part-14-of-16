class EditorManager {
    constructor(ide) {
        this.ide = ide;
        this.editors = new Map();
        this.activeEditor = null;
        this.monacoLoaded = false;
    }

    async initialize() {
        await this.loadMonaco();
        this.setupEditorContainer();
    }

    async loadMonaco() {
        if (this.monacoLoaded) return;

        return new Promise((resolve, reject) => {
            require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs' } });
            require(['vs/editor/editor.main'], () => {
                this.monacoLoaded = true;
                this.configureMonaco();
                resolve();
            }, reject);
        });
    }

    configureMonaco() {
        monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
            noSemanticValidation: false,
            noSyntaxValidation: false
        });

        monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
            target: monaco.languages.typescript.ScriptTarget.ES2020,
            allowNonTsExtensions: true,
            moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
            module: monaco.languages.typescript.ModuleKind.CommonJS,
            noEmit: true,
            esModuleInterop: true,
            jsx: monaco.languages.typescript.JsxEmit.React,
            allowJs: true,
            typeRoots: ['node_modules/@types']
        });
    }

    setupEditorContainer() {
        const container = document.getElementById('editor-container');
        if (!container) return;

        container.innerHTML = '<div id="monaco-editor" style="width:100%;height:100%;"></div>';
    }

    createEditor(filePath, content, language) {
        const container = document.getElementById('monaco-editor');
        if (!container) return null;

        const editor = monaco.editor.create(container, {
            value: content,
            language: language,
            theme: 'vs-dark',
            automaticLayout: true,
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: false,
            cursorStyle: 'line',
            wordWrap: 'on',
            folding: true,
            foldingStrategy: 'indentation',
            showFoldingControls: 'always',
            matchBrackets: 'always',
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: 'on',
            tabCompletion: 'on',
            quickSuggestions: true,
            snippetSuggestions: 'inline'
        });

        this.editors.set(filePath, editor);
        this.activeEditor = editor;

        editor.onDidChangeModelContent(() => {
            this.handleContentChange(filePath);
        });

        return editor;
    }

    switchEditor(filePath) {
        if (this.editors.has(filePath)) {
            const editor = this.editors.get(filePath);
            this.activeEditor = editor;
            const container = document.getElementById('monaco-editor');
            container.innerHTML = '';
            editor.layout();
        }
    }

    async saveFile(filePath) {
        const editor = this.editors.get(filePath);
        if (!editor) return;

        const content = editor.getValue();
        
        const response = await fetch('/api/files/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ path: filePath, content })
        });

        const result = await response.json();
        if (result.success) {
            this.ide.showSuccess(`Saved ${filePath}`);
        }
    }

    handleContentChange(filePath) {
        this.ide.markFileAsDirty(filePath);
    }

    getActiveEditor() {
        return this.activeEditor;
    }

    dispose() {
        this.editors.forEach(editor => editor.dispose());
        this.editors.clear();
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = EditorManager;
}
