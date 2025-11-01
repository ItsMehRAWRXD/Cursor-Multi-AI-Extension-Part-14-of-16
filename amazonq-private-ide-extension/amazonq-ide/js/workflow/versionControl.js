class VersionControl {
    constructor(ide) {
        this.ide = ide;
        this.currentBranch = 'main';
        this.stagedFiles = new Set();
        this.commits = [];
    }

    async init() {
        await this.detectRepository();
        this.setupUI();
    }

    async detectRepository() {
        const hasGit = await this.ide.fileManager.exists('.git');
        if (!hasGit) {
            await this.initRepository();
        }
    }

    async initRepository() {
        await this.ide.terminalManager.execute('git init');
        this.showNotification('Git repository initialized');
    }

    async stage(files) {
        files.forEach(f => this.stagedFiles.add(f));
        await this.ide.terminalManager.execute(`git add ${files.join(' ')}`);
    }

    async commit(message) {
        await this.ide.terminalManager.execute(`git commit -m "${message}"`);
        this.commits.push({ message, date: new Date(), files: [...this.stagedFiles] });
        this.stagedFiles.clear();
    }

    async createBranch(name) {
        await this.ide.terminalManager.execute(`git checkout -b ${name}`);
        this.currentBranch = name;
    }

    async switchBranch(name) {
        await this.ide.terminalManager.execute(`git checkout ${name}`);
        this.currentBranch = name;
    }

    setupUI() {
        const panel = document.createElement('div');
        panel.className = 'version-control-panel';
        panel.innerHTML = `
            <div class="vc-header">
                <h3>Version Control</h3>
                <span class="current-branch">${this.currentBranch}</span>
            </div>
            <div class="vc-staged"></div>
            <div class="vc-actions">
                <input type="text" id="commit-message" placeholder="Commit message">
                <button onclick="ide.versionControl.commit(document.getElementById('commit-message').value)">Commit</button>
            </div>
        `;
        document.querySelector('.sidebar').appendChild(panel);
    }

    showNotification(message) {
        this.ide.showInfo(message);
    }
}

if (typeof module !== 'undefined') module.exports = VersionControl;
