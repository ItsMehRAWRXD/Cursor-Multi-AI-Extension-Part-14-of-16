"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorAuth = void 0;
const vscode = __importStar(require("vscode"));
const axios_1 = __importDefault(require("axios"));
const puppeteer = __importStar(require("puppeteer"));
class CursorAuth {
    constructor(context) {
        this.context = context;
        this.session = null;
        this.SESSION_KEY = 'cursor-session';
        this.loadSession();
    }
    loadSession() {
        const saved = this.context.globalState.get(this.SESSION_KEY);
        if (saved && saved.expiresAt > Date.now()) {
            this.session = saved;
        }
    }
    async saveSession(session) {
        this.session = session;
        await this.context.globalState.update(this.SESSION_KEY, session);
    }
    async login() {
        try {
            const browser = await puppeteer.launch({
                headless: false,
                defaultViewport: null,
                args: ['--start-maximized']
            });
            const page = await browser.newPage();
            await page.goto('https://cursor.com/agents');
            await vscode.window.showInformationMessage('Login to Cursor in the browser', 'OK');
            let accessToken = null;
            page.on('response', async (response) => {
                if (response.url().includes('cursor.com')) {
                    try {
                        const cookies = await page.cookies();
                        const authCookie = cookies.find(c => c.name.includes('token') || c.name.includes('auth'));
                        if (authCookie)
                            accessToken = authCookie.value;
                    }
                    catch (e) { }
                }
            });
            await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 300000 });
            if (!accessToken) {
                const cookies = await page.cookies();
                const authCookie = cookies.find(c => c.name.includes('token') || c.name.includes('auth'));
                if (authCookie)
                    accessToken = authCookie.value;
            }
            await browser.close();
            if (accessToken) {
                await this.saveSession({
                    accessToken,
                    expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000)
                });
                await vscode.window.showInformationMessage('Logged in to Cursor!');
                return true;
            }
            return false;
        }
        catch (error) {
            await vscode.window.showErrorMessage(`Login failed: ${error.message}`);
            return false;
        }
    }
    async sendMessage(prompt) {
        if (!this.session || this.session.expiresAt < Date.now()) {
            const success = await this.login();
            if (!success)
                throw new Error('Login required');
        }
        const response = await axios_1.default.post('https://cursor.com/api/chat', { message: prompt }, { headers: { 'Authorization': `Bearer ${this.session.accessToken}` } });
        return response.data.response || 'No response';
    }
    isLoggedIn() {
        return this.session !== null && this.session.expiresAt > Date.now();
    }
    async logout() {
        this.session = null;
        await this.context.globalState.update(this.SESSION_KEY, undefined);
    }
}
exports.CursorAuth = CursorAuth;
//# sourceMappingURL=cursor-auth.js.map