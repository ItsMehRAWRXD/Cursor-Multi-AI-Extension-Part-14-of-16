import * as vscode from 'vscode';
import { KimiAuth } from './providers/kimi-auth';
import { GeminiAuth } from './providers/gemini-auth';
import { ClaudeAuth } from './providers/claude-auth';
import { CursorAuth } from './providers/cursor-auth';

type AIProvider = 'kimi' | 'gemini' | 'claude' | 'cursor';

export class MultiAICopilot {
    private kimiAuth: KimiAuth;
    private geminiAuth: GeminiAuth;
    private claudeAuth: ClaudeAuth;
    private cursorAuth: CursorAuth;
    private currentProvider: AIProvider;

    constructor(context: vscode.ExtensionContext) {
        this.kimiAuth = new KimiAuth(context);
        this.geminiAuth = new GeminiAuth(context);
        this.claudeAuth = new ClaudeAuth(context);
        this.cursorAuth = new CursorAuth(context);
        this.currentProvider = vscode.workspace.getConfiguration('multi-ai-copilot').get('defaultProvider', 'kimi');
    }

    private getAuth(provider: AIProvider) {
        switch (provider) {
            case 'kimi': return this.kimiAuth;
            case 'gemini': return this.geminiAuth;
            case 'claude': return this.claudeAuth;
            case 'cursor': return this.cursorAuth;
        }
    }

    public async switchProvider(): Promise<void> {
        const provider = await vscode.window.showQuickPick(
            ['kimi', 'gemini', 'claude', 'cursor'],
            { placeHolder: 'Select AI provider' }
        ) as AIProvider;

        if (provider) {
            this.currentProvider = provider;
            await vscode.workspace.getConfiguration('multi-ai-copilot').update('defaultProvider', provider, vscode.ConfigurationTarget.Global);
            await vscode.window.showInformationMessage(`Switched to ${provider.toUpperCase()}`);
        }
    }

    public async login(provider?: AIProvider): Promise<void> {
        const targetProvider = provider || this.currentProvider;
        const auth = this.getAuth(targetProvider);
        await auth.login();
    }

    public async logout(provider?: AIProvider): Promise<void> {
        const targetProvider = provider || this.currentProvider;
        const auth = this.getAuth(targetProvider);
        await auth.logout();
        await vscode.window.showInformationMessage(`Logged out from ${targetProvider.toUpperCase()}`);
    }

    public async askAI(): Promise<void> {
        const question = await vscode.window.showInputBox({
            prompt: `Ask ${this.currentProvider.toUpperCase()}`,
            placeHolder: 'Enter your question...'
        });

        if (!question) return;

        await this.processRequest(question);
    }

    public async explainCode(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            await vscode.window.showWarningMessage('No active editor');
            return;
        }

        const selection = editor.selection;
        const text = editor.document.getText(selection.isEmpty ? undefined : selection);
        if (!text) {
            await vscode.window.showWarningMessage('No code selected');
            return;
        }

        const language = editor.document.languageId;
        const prompt = `Explain this ${language} code:\n\n${text}`;
        await this.processRequest(prompt);
    }

    public async optimizeCode(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            await vscode.window.showWarningMessage('No active editor');
            return;
        }

        const selection = editor.selection;
        const text = editor.document.getText(selection.isEmpty ? undefined : selection);
        if (!text) {
            await vscode.window.showWarningMessage('No code selected');
            return;
        }

        const language = editor.document.languageId;
        const prompt = `Optimize this ${language} code:\n\n${text}`;
        await this.processRequest(prompt);
    }

    public async generateCode(): Promise<void> {
        const description = await vscode.window.showInputBox({
            prompt: 'Describe the code to generate',
            placeHolder: 'e.g., Create a function to sort an array'
        });

        if (!description) return;

        const editor = vscode.window.activeTextEditor;
        const language = editor ? editor.document.languageId : 'javascript';
        const prompt = `Generate ${language} code: ${description}`;
        await this.processRequest(prompt);
    }

    private async processRequest(prompt: string): Promise<void> {
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: `${this.currentProvider.toUpperCase()} is thinking...`,
            cancellable: false
        }, async () => {
            try {
                const auth = this.getAuth(this.currentProvider);
                const response = await auth.sendMessage(prompt);

                const doc = await vscode.workspace.openTextDocument({
                    content: `${this.currentProvider.toUpperCase()} Response:\n\n${response}\n\n---\nPrompt: ${prompt}`,
                    language: 'markdown'
                });

                await vscode.window.showTextDocument(doc);
            } catch (error: any) {
                await vscode.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }
}

export function activate(context: vscode.ExtensionContext) {
    const copilot = new MultiAICopilot(context);

    context.subscriptions.push(
        vscode.commands.registerCommand('multi-ai-copilot.switchProvider', () => copilot.switchProvider()),
        vscode.commands.registerCommand('multi-ai-copilot.login', () => copilot.login()),
        vscode.commands.registerCommand('multi-ai-copilot.logout', () => copilot.logout()),
        vscode.commands.registerCommand('multi-ai-copilot.askAI', () => copilot.askAI()),
        vscode.commands.registerCommand('multi-ai-copilot.explainCode', () => copilot.explainCode()),
        vscode.commands.registerCommand('multi-ai-copilot.optimizeCode', () => copilot.optimizeCode()),
        vscode.commands.registerCommand('multi-ai-copilot.generateCode', () => copilot.generateCode()),
        vscode.commands.registerCommand('multi-ai-copilot.loginKimi', () => copilot.login('kimi')),
        vscode.commands.registerCommand('multi-ai-copilot.loginGemini', () => copilot.login('gemini')),
        vscode.commands.registerCommand('multi-ai-copilot.loginClaude', () => copilot.login('claude')),
        vscode.commands.registerCommand('multi-ai-copilot.loginCursor', () => copilot.login('cursor'))
    );

    const config = vscode.workspace.getConfiguration('multi-ai-copilot');
    const defaultProvider = config.get('defaultProvider', 'kimi');
    vscode.window.showInformationMessage(
        `Multi-AI Copilot ready! Current: ${defaultProvider.toUpperCase()}`,
        'Switch Provider',
        'Login'
    ).then(selection => {
        if (selection === 'Switch Provider') {
            copilot.switchProvider();
        } else if (selection === 'Login') {
            copilot.login();
        }
    });
}

export function deactivate() {}
