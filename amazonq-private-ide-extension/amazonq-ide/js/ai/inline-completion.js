class InlineCompletionProvider {
    constructor(aiService) {
        this.aiService = aiService;
        this.cache = new Map();
        this.debounceTimer = null;
    }

    async getSuggestion(code, cursorPosition, language) {
        const cacheKey = `${code}-${cursorPosition}`;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const context = this.extractContext(code, cursorPosition);
        const prompt = `Complete this ${language} code:\n${context}`;
        
        try {
            const completion = await this.aiService.complete(prompt);
            this.cache.set(cacheKey, completion);
            return completion;
        } catch (error) {
            console.error('[InlineCompletion] Error:', error);
            return null;
        }
    }

    extractContext(code, position) {
        const lines = code.split('\n');
        const currentLine = Math.floor(position / 80);
        const start = Math.max(0, currentLine - 10);
        const end = Math.min(lines.length, currentLine + 3);
        return lines.slice(start, end).join('\n');
    }

    debounce(fn, delay = 300) {
        return (...args) => {
            clearTimeout(this.debounceTimer);
            this.debounceTimer = setTimeout(() => fn(...args), delay);
        };
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = InlineCompletionProvider;
}
