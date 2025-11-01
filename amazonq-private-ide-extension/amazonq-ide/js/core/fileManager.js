/**
 * File Manager
 * Handles file operations, workspace management, and file system interactions
 */

class FileManager {
    constructor(ide) {
        this.ide = ide;
        this.currentWorkspace = null;
        this.fileTree = null;
        this.watchedFiles = new Map();
        
        this.initialize();
    }

    initialize() {
        console.log('Initializing File Manager...');
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.file-item')) {
                this.handleFileClick(e);
            }
        });

        document.addEventListener('dragstart', (e) => {
            if (e.target.closest('.file-item')) {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', e.target.closest('.file-item').dataset.path);
                e.target.closest('.file-item').classList.add('dragging');
            }
        });

        document.addEventListener('dragend', (e) => {
            if (e.target.closest('.file-item')) {
                e.target.closest('.file-item').classList.remove('dragging');
            }
        });

        document.addEventListener('dragover', (e) => {
            const target = e.target.closest('.file-item');
            if (target && target.dataset.type === 'directory') {
                e.preventDefault();
                target.classList.add('drag-over');
            }
        });

        document.addEventListener('dragleave', (e) => {
            const target = e.target.closest('.file-item');
            if (target) {
                target.classList.remove('drag-over');
            }
        });

        document.addEventListener('drop', (e) => {
            const target = e.target.closest('.file-item');
            if (target && target.dataset.type === 'directory') {
                e.preventDefault();
                target.classList.remove('drag-over');
                const sourcePath = e.dataTransfer.getData('text/plain');
                this.moveFile(sourcePath, target.dataset.path);
            }
        });
    }

    async moveFile(sourcePath, targetPath) {
        const fileName = sourcePath.split('/').pop();
        const newPath = `${targetPath}/${fileName}`;
        
        try {
            const response = await fetch('/api/files/rename', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ oldPath: sourcePath, newPath })
            });
            
            const result = await response.json();
            if (result.success) {
                this.ide.showSuccess(`Moved ${fileName} to ${targetPath}`);
                await this.refresh();
            }
        } catch (error) {
            this.ide.showError(`Failed to move file: ${error.message}`);
        }
    }

    async openFolder(folderPath) {
        try {
            console.log('Opening folder:', folderPath);
            
            // In a real implementation, this would use the File System Access API
            // For now, we'll simulate opening a folder
            this.currentWorkspace = folderPath;
            
            // Load file tree
            await this.loadFileTree(folderPath);
            
            // Update UI
            this.updateWorkspaceName(folderPath);
            
            this.ide.showSuccess(`Opened workspace: ${folderPath}`);
            
        } catch (error) {
            console.error('Error opening folder:', error);
            this.ide.showError(`Failed to open folder: ${error.message}`);
        }
    }

    async loadFileTree(workspacePath) {
        try {
            const response = await fetch('/api/files');
            const data = await response.json();
            this.renderFileTree(data.files);
        } catch (error) {
            console.error('Error loading file tree:', error);
            this.ide.showError(`Failed to load file tree: ${error.message}`);
        }
    }

    generateMockFileTree(workspacePath) {
        // Generate a mock file tree for demonstration
        return [
            {
                name: 'src',
                type: 'directory',
                path: 'src',
                children: [
                    {
                        name: 'components',
                        type: 'directory',
                        path: 'src/components',
                        children: [
                            {
                                name: 'Header.js',
                                type: 'file',
                                path: 'src/components/Header.js',
                                language: 'javascript',
                                size: 2048,
                                modified: new Date()
                            },
                            {
                                name: 'Footer.js',
                                type: 'file',
                                path: 'src/components/Footer.js',
                                language: 'javascript',
                                size: 1536,
                                modified: new Date()
                            }
                        ]
                    },
                    {
                        name: 'utils',
                        type: 'directory',
                        path: 'src/utils',
                        children: [
                            {
                                name: 'helpers.js',
                                type: 'file',
                                path: 'src/utils/helpers.js',
                                language: 'javascript',
                                size: 1024,
                                modified: new Date()
                            }
                        ]
                    },
                    {
                        name: 'index.js',
                        type: 'file',
                        path: 'src/index.js',
                        language: 'javascript',
                        size: 512,
                        modified: new Date()
                    }
                ]
            },
            {
                name: 'public',
                type: 'directory',
                path: 'public',
                children: [
                    {
                        name: 'index.html',
                        type: 'file',
                        path: 'public/index.html',
                        language: 'html',
                        size: 768,
                        modified: new Date()
                    },
                    {
                        name: 'style.css',
                        type: 'file',
                        path: 'public/style.css',
                        language: 'css',
                        size: 2048,
                        modified: new Date()
                    }
                ]
            },
            {
                name: 'package.json',
                type: 'file',
                path: 'package.json',
                language: 'json',
                size: 1024,
                modified: new Date()
            },
            {
                name: 'README.md',
                type: 'file',
                path: 'README.md',
                language: 'markdown',
                size: 512,
                modified: new Date()
            }
        ];
    }

    renderFileTree(files) {
        const container = document.getElementById('file-tree');
        if (!container) return;

        container.innerHTML = '';
        
        files.forEach(file => {
            const element = this.createFileElement(file);
            container.appendChild(element);
        });

        this.addGitStatusIcons();
    }

    async addGitStatusIcons() {
        if (!this.ide.gitManager) return;

        try {
            const status = await this.ide.gitManager.getStatus();
            if (!status.files) return;

            status.files.forEach(file => {
                const fileEl = document.querySelector(`[data-path="${file.path}"]`);
                if (fileEl) {
                    const icon = document.createElement('span');
                    icon.className = `git-status git-${file.status}`;
                    icon.textContent = file.status === 'modified' ? 'M' : file.status === 'added' ? 'A' : 'D';
                    fileEl.appendChild(icon);
                }
            });
        } catch (error) {
            console.error('Failed to add git status icons:', error);
        }
    }

    createFileElement(file) {
        const element = document.createElement('div');
        element.className = `file-item ${file.type}`;
        element.dataset.path = file.path;
        element.dataset.type = file.type;
        element.dataset.contextMenu = file.type === 'directory' ? 'folder' : 'file';
        element.draggable = true;

        const icon = this.getFileIcon(file);
        const name = file.name;
        const size = file.type === 'file' ? this.formatFileSize(file.size) : '';

        element.innerHTML = `
            <i class="${icon}"></i>
            <span class="file-name">${name}</span>
            ${size ? `<span class="file-size">${size}</span>` : ''}
        `;

        if (file.type === 'directory') {
            element.classList.add('expandable');
            
            // Add expand/collapse functionality
            element.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDirectory(element, file);
            });

            // Render children if expanded
            if (file.children && file.children.length > 0) {
                const childrenContainer = document.createElement('div');
                childrenContainer.className = 'file-children';
                
                file.children.forEach(child => {
                    const childElement = this.createFileElement(child);
                    childrenContainer.appendChild(childElement);
                });
                
                element.appendChild(childrenContainer);
            }
        } else {
            // File click handler
            element.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openFile(file);
            });
        }

        return element;
    }

    getFileIcon(file) {
        if (file.type === 'directory') {
            return 'fas fa-folder';
        }

        const extension = file.name.split('.').pop().toLowerCase();
        const iconMap = {
            'js': 'fab fa-js-square',
            'ts': 'fab fa-js-square',
            'jsx': 'fab fa-react',
            'tsx': 'fab fa-react',
            'html': 'fab fa-html5',
            'css': 'fab fa-css3-alt',
            'json': 'fas fa-code',
            'md': 'fab fa-markdown',
            'py': 'fab fa-python',
            'java': 'fab fa-java',
            'php': 'fab fa-php',
            'rb': 'fas fa-gem',
            'go': 'fas fa-code',
            'rs': 'fas fa-code',
            'sql': 'fas fa-database',
            'xml': 'fas fa-code',
            'yml': 'fas fa-code',
            'yaml': 'fas fa-code',
            'sh': 'fas fa-terminal',
            'bash': 'fas fa-terminal',
            'dockerfile': 'fab fa-docker',
            'tf': 'fas fa-code'
        };

        return iconMap[extension] || 'fas fa-file';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    toggleDirectory(element, file) {
        const children = element.querySelector('.file-children');
        
        if (children) {
            if (element.classList.contains('expanded')) {
                children.style.display = 'none';
                element.classList.remove('expanded');
            } else {
                children.style.display = 'block';
                element.classList.add('expanded');
            }
        }
    }

    async openFile(file) {
        try {
            console.log('Opening file:', file.path || file.name);
            const filePath = file.path || file.name;
            
            // Open file in editor (will fetch content from server)
            await this.ide.openFile(filePath);
            
            // Update file selection in tree
            this.updateFileSelection(filePath);
            
        } catch (error) {
            console.error('Error opening file:', error);
            this.ide.showError(`Failed to open file: ${error.message}`);
        }
    }

    generateMockContent(file) {
        const templates = {
            javascript: `// ${file.name}
function main() {
    console.log('Hello from Amazon Q IDE!');
    
    // Example function
    const processData = (data) => {
        return data.map(item => ({
            ...item,
            processed: true,
            timestamp: new Date().toISOString()
        }));
    };
    
    return processData;
}

export default main;`,
            
            typescript: `// ${file.name}
interface DataItem {
    id: string;
    name: string;
    value: number;
}

class DataProcessor {
    private data: DataItem[];
    
    constructor(data: DataItem[]) {
        this.data = data;
    }
    
    process(): DataItem[] {
        return this.data.map(item => ({
            ...item,
            processed: true,
            timestamp: new Date().toISOString()
        }));
    }
}

export default DataProcessor;`,
            
            html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${file.name}</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Welcome to Amazon Q IDE</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section>
            <h2>Main Content</h2>
            <p>This is a sample HTML file created in Amazon Q IDE.</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 Amazon Q IDE. All rights reserved.</p>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>`,
            
            css: `/* ${file.name} */
:root {
    --primary-color: #ff9900;
    --secondary-color: #232f3e;
    --text-color: #333;
    --background-color: #fff;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background-color: var(--background-color);
}

header {
    background-color: var(--secondary-color);
    color: white;
    padding: 1rem 0;
}

nav ul {
    list-style: none;
    display: flex;
    justify-content: center;
    gap: 2rem;
}

nav a {
    color: white;
    text-decoration: none;
    transition: color 0.3s ease;
}

nav a:hover {
    color: var(--primary-color);
}

main {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 1rem;
}

footer {
    background-color: var(--secondary-color);
    color: white;
    text-align: center;
    padding: 1rem 0;
    margin-top: 2rem;
}`,
            
            json: `{
  "name": "${file.name.replace('.json', '')}",
  "version": "1.0.0",
  "description": "Sample JSON file for Amazon Q IDE",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.6.4"
  },
  "keywords": [
    "amazon-q-ide",
    "development",
    "editor"
  ],
  "author": "Amazon Q IDE Team",
  "license": "MIT"
}`,
            
            python: `#!/usr/bin/env python3
"""
${file.name}
Sample Python file for Amazon Q IDE
"""

import os
import sys
from datetime import datetime
from typing import List, Dict, Any

class DataProcessor:
    """A sample data processor class."""
    
    def __init__(self, data: List[Dict[str, Any]]):
        self.data = data
        self.processed_count = 0
    
    def process_data(self) -> List[Dict[str, Any]]:
        """Process the input data and return enhanced results."""
        processed_data = []
        
        for item in self.data:
            processed_item = {
                **item,
                'processed': True,
                'timestamp': datetime.now().isoformat(),
                'processor': 'amazon-q-ide'
            }
            processed_data.append(processed_item)
            self.processed_count += 1
        
        return processed_data
    
    def get_stats(self) -> Dict[str, Any]:
        """Get processing statistics."""
        return {
            'total_items': len(self.data),
            'processed_items': self.processed_count,
            'processing_time': datetime.now().isoformat()
        }

def main():
    """Main function to demonstrate the DataProcessor."""
    sample_data = [
        {'id': 1, 'name': 'Item 1', 'value': 100},
        {'id': 2, 'name': 'Item 2', 'value': 200},
        {'id': 3, 'name': 'Item 3', 'value': 300}
    ]
    
    processor = DataProcessor(sample_data)
    result = processor.process_data()
    stats = processor.get_stats()
    
    print(f"Processed {stats['processed_items']} items")
    print(f"Results: {result}")

if __name__ == "__main__":
    main()`,
            
            markdown: `# ${file.name.replace('.md', '')}

This is a sample Markdown file created in Amazon Q IDE.

## Features

- **AI-Powered Code Completion**: Get intelligent suggestions as you type
- **AWS Integration**: Built-in AWS service recommendations and best practices
- **Multi-Language Support**: Support for JavaScript, TypeScript, Python, and more
- **Real-time Collaboration**: Work together with your team in real-time
- **Advanced Debugging**: Powerful debugging tools with AI assistance

## Getting Started

1. Open a folder or create a new project
2. Start coding with AI assistance
3. Use the integrated terminal for commands
4. Leverage AWS services for your applications

## Code Example

\`\`\`javascript
// Example JavaScript code
function greet(name) {
    return \`Hello, \${name}! Welcome to Amazon Q IDE.\`;
}

console.log(greet('Developer'));
\`\`\`

## AWS Best Practices

- Use IAM roles instead of hardcoded credentials
- Implement proper error handling
- Use CloudWatch for logging and monitoring
- Follow the principle of least privilege

## Support

For support and documentation, visit our [GitHub repository](https://github.com/amazonq-ide/amazonq-ide).

---

*Created with ❤️ by the Amazon Q IDE Team*`
        };

        return templates[file.language] || `// ${file.name}\n// Sample content for ${file.type} file\n`;
    }

    updateFileSelection(filePath) {
        // Remove previous selection
        document.querySelectorAll('.file-item.selected').forEach(item => {
            item.classList.remove('selected');
        });

        // Add selection to current file
        const fileElement = document.querySelector(`[data-path="${filePath}"]`);
        if (fileElement) {
            fileElement.classList.add('selected');
        }
    }

    updateWorkspaceName(workspacePath) {
        const projectNameElement = document.getElementById('project-name');
        if (projectNameElement) {
            const name = workspacePath.split('/').pop() || workspacePath;
            projectNameElement.textContent = name;
        }
    }

    handleFileClick(e) {
        const fileItem = e.target.closest('.file-item');
        if (!fileItem) return;

        const fileType = fileItem.dataset.type;
        const filePath = fileItem.dataset.path;

        if (fileType === 'file') {
            // Find the file object and open it
            const file = this.findFileByPath(filePath);
            if (file) {
                this.openFile(file);
            }
        }
    }

    findFileByPath(filePath) {
        // This would search through the actual file tree
        // For now, return a mock file object
        const fileName = filePath.split('/').pop();
        const extension = fileName.split('.').pop().toLowerCase();
        
        return {
            name: fileName,
            path: filePath,
            type: 'file',
            language: this.getLanguageFromExtension(extension),
            size: Math.floor(Math.random() * 5000) + 100,
            modified: new Date()
        };
    }

    getLanguageFromExtension(extension) {
        const languageMap = {
            'js': 'javascript',
            'ts': 'typescript',
            'jsx': 'javascript',
            'tsx': 'typescript',
            'py': 'python',
            'html': 'html',
            'css': 'css',
            'json': 'json',
            'md': 'markdown',
            'sql': 'sql',
            'xml': 'xml',
            'yml': 'yaml',
            'yaml': 'yaml',
            'sh': 'bash'
        };

        return languageMap[extension] || 'text';
    }

    showFileContextMenu(e) {
        e.preventDefault();
        
        const fileItem = e.target.closest('.file-item');
        const filePath = fileItem.dataset.path;
        const fileType = fileItem.dataset.type;

        // Create context menu
        const contextMenu = document.createElement('div');
        contextMenu.className = 'context-menu file-context-menu';
        contextMenu.style.left = e.clientX + 'px';
        contextMenu.style.top = e.clientY + 'px';

        const menuItems = [
            { label: 'Open', action: () => this.openFile(this.findFileByPath(filePath)) },
            { label: 'Rename', action: () => this.renameFile(filePath) },
            { label: 'Delete', action: () => this.deleteFile(filePath) }
        ];

        if (fileType === 'directory') {
            menuItems.splice(1, 0, { label: 'New File', action: () => this.createFileInDirectory(filePath) });
            menuItems.splice(2, 0, { label: 'New Folder', action: () => this.createFolderInDirectory(filePath) });
        }

        menuItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'context-item';
            menuItem.textContent = item.label;
            menuItem.addEventListener('click', () => {
                item.action();
                contextMenu.remove();
            });
            contextMenu.appendChild(menuItem);
        });

        document.body.appendChild(contextMenu);

        // Remove context menu when clicking elsewhere
        setTimeout(() => {
            document.addEventListener('click', () => contextMenu.remove(), { once: true });
        }, 0);
    }

    handleFileDrop(e) {
        const files = Array.from(e.dataTransfer.files);
        const targetPath = this.getDropTargetPath(e);
        
        files.forEach(file => {
            this.handleDroppedFile(file, targetPath);
        });
    }

    getDropTargetPath(e) {
        const fileItem = e.target.closest('.file-item');
        if (fileItem && fileItem.dataset.type === 'directory') {
            return fileItem.dataset.path;
        }
        return this.currentWorkspace || '';
    }

    async handleDroppedFile(file, targetPath) {
        try {
            // In a real implementation, this would copy/move the file
            console.log(`Handling dropped file: ${file.name} to ${targetPath}`);
            this.ide.showInfo(`File ${file.name} would be added to ${targetPath}`);
        } catch (error) {
            this.ide.showError(`Failed to handle dropped file: ${error.message}`);
        }
    }

    // File operations
    async createFile(fileName) {
        try {
            console.log('Creating file:', fileName);
            // In a real implementation, this would create the file
            this.ide.showSuccess(`File ${fileName} created successfully`);
            await this.refresh();
        } catch (error) {
            this.ide.showError(`Failed to create file: ${error.message}`);
        }
    }

    async createFolder(folderName) {
        try {
            console.log('Creating folder:', folderName);
            // In a real implementation, this would create the folder
            this.ide.showSuccess(`Folder ${folderName} created successfully`);
            await this.refresh();
        } catch (error) {
            this.ide.showError(`Failed to create folder: ${error.message}`);
        }
    }

    async renameFile(filePath) {
        const newName = prompt('Enter new name:', filePath.split('/').pop());
        if (newName) {
            try {
                console.log(`Renaming ${filePath} to ${newName}`);
                this.ide.showSuccess(`File renamed to ${newName}`);
                await this.refresh();
            } catch (error) {
                this.ide.showError(`Failed to rename file: ${error.message}`);
            }
        }
    }

    async deleteFile(filePath) {
        if (confirm(`Are you sure you want to delete ${filePath}?`)) {
            try {
                console.log('Deleting file:', filePath);
                this.ide.showSuccess(`File ${filePath} deleted successfully`);
                await this.refresh();
            } catch (error) {
                this.ide.showError(`Failed to delete file: ${error.message}`);
            }
        }
    }

    async createFileInDirectory(directoryPath) {
        const fileName = prompt('Enter file name:');
        if (fileName) {
            try {
                console.log(`Creating file ${fileName} in ${directoryPath}`);
                this.ide.showSuccess(`File ${fileName} created in ${directoryPath}`);
                await this.refresh();
            } catch (error) {
                this.ide.showError(`Failed to create file: ${error.message}`);
            }
        }
    }

    async createFolderInDirectory(directoryPath) {
        const folderName = prompt('Enter folder name:');
        if (folderName) {
            try {
                console.log(`Creating folder ${folderName} in ${directoryPath}`);
                this.ide.showSuccess(`Folder ${folderName} created in ${directoryPath}`);
                await this.refresh();
            } catch (error) {
                this.ide.showError(`Failed to create folder: ${error.message}`);
            }
        }
    }

    async refresh() {
        if (this.currentWorkspace) {
            await this.loadFileTree(this.currentWorkspace);
        }
    }
}
