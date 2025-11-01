const FileManager = require('../js/core/fileManager');

describe('FileManager', () => {
    let fileManager;
    let mockIde;

    beforeEach(() => {
        mockIde = {
            showSuccess: jest.fn(),
            showError: jest.fn(),
            openFile: jest.fn()
        };
        fileManager = new FileManager(mockIde);
    });

    describe('getFileIcon', () => {
        it('should return correct icon for JavaScript files', () => {
            const file = { name: 'test.js', type: 'file' };
            const icon = fileManager.getFileIcon(file);
            expect(icon).toBe('fab fa-js-square');
        });

        it('should return folder icon for directories', () => {
            const file = { name: 'folder', type: 'directory' };
            const icon = fileManager.getFileIcon(file);
            expect(icon).toBe('fas fa-folder');
        });

        it('should return default icon for unknown types', () => {
            const file = { name: 'test.xyz', type: 'file' };
            const icon = fileManager.getFileIcon(file);
            expect(icon).toBe('fas fa-file');
        });
    });

    describe('formatFileSize', () => {
        it('should format bytes correctly', () => {
            expect(fileManager.formatFileSize(0)).toBe('0 B');
            expect(fileManager.formatFileSize(1024)).toBe('1 KB');
            expect(fileManager.formatFileSize(1048576)).toBe('1 MB');
        });
    });

    describe('getLanguageFromExtension', () => {
        it('should return correct language for extensions', () => {
            expect(fileManager.getLanguageFromExtension('js')).toBe('javascript');
            expect(fileManager.getLanguageFromExtension('py')).toBe('python');
            expect(fileManager.getLanguageFromExtension('html')).toBe('html');
        });

        it('should return text for unknown extensions', () => {
            expect(fileManager.getLanguageFromExtension('xyz')).toBe('text');
        });
    });
});
