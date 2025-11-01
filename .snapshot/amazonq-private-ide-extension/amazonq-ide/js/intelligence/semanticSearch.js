/**
 * Semantic Code Search - Hidden Power Feature
 * Find code by meaning, not just text - revolutionary search capabilities
 */

class SemanticSearch {
    constructor(ide) {
        this.ide = ide;
        this.searchIndex = new Map();
        this.semanticCache = new Map();
        this.searchHistory = [];
        this.searchPatterns = {
            intent: [
                { pattern: /authentication|login|auth|signin/i, category: 'authentication' },
                { pattern: /authorization|permission|access|role/i, category: 'authorization' },
                { pattern: /validation|validate|check|verify/i, category: 'validation' },
                { pattern: /error|exception|fail|catch/i, category: 'error-handling' },
                { pattern: /cache|memoize|store|redis/i, category: 'caching' },
                { pattern: /log|debug|trace|monitor/i, category: 'logging' },
                { pattern: /config|setting|option|parameter/i, category: 'configuration' },
                { pattern: /test|spec|mock|stub/i, category: 'testing' },
                { pattern: /database|db|query|sql/i, category: 'database' },
                { pattern: /api|endpoint|route|service/i, category: 'api' },
                { pattern: /upload|download|file|storage/i, category: 'file-handling' },
                { pattern: /email|notification|message|alert/i, category: 'notification' },
                { pattern: /payment|billing|invoice|charge/i, category: 'payment' },
                { pattern: /security|encrypt|hash|password/i, category: 'security' },
                { pattern: /performance|optimize|speed|fast/i, category: 'performance' }
            ],
            structure: [
                { pattern: /function\s+\w+/, type: 'function' },
                { pattern: /class\s+\w+/, type: 'class' },
                { pattern: /const\s+\w+\s*=/, type: 'constant' },
                { pattern: /let\s+\w+\s*=/, type: 'variable' },
                { pattern: /import\s+.*from/, type: 'import' },
                { pattern: /export\s+/, type: 'export' },
                { pattern: /async\s+function/, type: 'async-function' },
                { pattern: /await\s+/, type: 'await' },
                { pattern: /Promise\./, type: 'promise' },
                { pattern: /try\s*{/, type: 'try-catch' },
                { pattern: /if\s*\(/, type: 'conditional' },
                { pattern: /for\s*\(/, type: 'loop' },
                { pattern: /while\s*\(/, type: 'loop' }
            ],
            aws: [
                { pattern: /lambda/i, service: 'Lambda' },
                { pattern: /s3/i, service: 'S3' },
                { pattern: /dynamodb/i, service: 'DynamoDB' },
                { pattern: /apigateway/i, service: 'API Gateway' },
                { pattern: /cloudformation/i, service: 'CloudFormation' },
                { pattern: /iam/i, service: 'IAM' },
                { pattern: /vpc/i, service: 'VPC' },
                { pattern: /cloudwatch/i, service: 'CloudWatch' },
                { pattern: /eventbridge/i, service: 'EventBridge' },
                { pattern: /stepfunctions/i, service: 'Step Functions' },
                { pattern: /sqs/i, service: 'SQS' },
                { pattern: /sns/i, service: 'SNS' },
                { pattern: /rds/i, service: 'RDS' },
                { pattern: /ec2/i, service: 'EC2' }
            ]
        };
        
        this.initialize();
    }

    initialize() {
        console.log('Semantic Search initialized - Hidden power feature activated');
        this.setupSearchInterface();
        this.startIndexing();
        this.setupKeyboardShortcuts();
        this.loadSearchHistory();
    }

    setupSearchInterface() {
        // Create hidden semantic search panel
        const panel = document.createElement('div');
        panel.id = 'semantic-search-panel';
        panel.className = 'semantic-search-panel hidden';
        
        panel.innerHTML = `
            <div class="semantic-search-header">
                <h3>Semantic Code Search</h3>
                <button class="close-semantic-search"><i class="fas fa-times"></i></button>
            </div>
            <div class="semantic-search-input">
                <input type="text" id="semantic-search-input" placeholder="Search by meaning... (e.g., 'authentication logic', 'error handling', 'AWS Lambda')">
                <button id="semantic-search-btn"><i class="fas fa-search"></i></button>
            </div>
            <div class="semantic-search-filters">
                <button class="filter-btn active" data-filter="all">All</button>
                <button class="filter-btn" data-filter="intent">Intent</button>
                <button class="filter-btn" data-filter="structure">Structure</button>
                <button class="filter-btn" data-filter="aws">AWS</button>
                <button class="filter-btn" data-filter="recent">Recent</button>
            </div>
            <div class="semantic-search-results" id="semantic-search-results">
                <!-- Results will be populated dynamically -->
            </div>
            <div class="semantic-search-suggestions" id="semantic-search-suggestions">
                <h4>Search Suggestions</h4>
                <div class="suggestion-chips">
                    <span class="suggestion-chip">authentication</span>
                    <span class="suggestion-chip">error handling</span>
                    <span class="suggestion-chip">AWS Lambda</span>
                    <span class="suggestion-chip">database queries</span>
                    <span class="suggestion-chip">API endpoints</span>
                    <span class="suggestion-chip">validation logic</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        this.setupSemanticEventListeners();
    }

    setupSemanticEventListeners() {
        const panel = document.getElementById('semantic-search-panel');
        const searchInput = panel.querySelector('#semantic-search-input');
        const searchBtn = panel.querySelector('#semantic-search-btn');
        
        // Close button
        panel.querySelector('.close-semantic-search').addEventListener('click', () => {
            this.hideSemanticSearch();
        });

        // Search button
        searchBtn.addEventListener('click', () => {
            this.performSemanticSearch(searchInput.value);
        });

        // Enter key search
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSemanticSearch(searchInput.value);
            }
        });

        // Real-time search suggestions
        searchInput.addEventListener('input', (e) => {
            this.showSearchSuggestions(e.target.value);
        });

        // Filter buttons
        panel.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchFilter(e.target.dataset.filter);
            });
        });

        // Suggestion chips
        panel.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                searchInput.value = chip.textContent;
                this.performSemanticSearch(chip.textContent);
            });
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'F') {
                e.preventDefault();
                this.toggleSemanticSearch();
            }
        });
    }

    startIndexing() {
        // Index current code
        this.indexCurrentCode();
        
        // Set up periodic re-indexing
        setInterval(() => {
            this.indexCurrentCode();
        }, 30000); // Every 30 seconds
    }

    indexCurrentCode() {
        if (!this.ide.editor) return;
        
        const code = this.ide.editor.getValue();
        const language = this.detectLanguage();
        const filePath = this.getCurrentFilePath();
        
        if (!code.trim()) return;
        
        const index = {
            filePath: filePath,
            language: language,
            content: code,
            lines: code.split('\n'),
            timestamp: new Date().toISOString(),
            semantic: this.extractSemanticFeatures(code),
            structure: this.extractStructuralFeatures(code),
            aws: this.extractAWSFeatures(code),
            intent: this.extractIntentFeatures(code)
        };
        
        this.searchIndex.set(filePath || 'current', index);
    }

    extractSemanticFeatures(code) {
        const features = {
            functions: [],
            classes: [],
            variables: [],
            imports: [],
            patterns: [],
            concepts: []
        };
        
        // Extract functions
        const functionMatches = code.match(/function\s+(\w+)\s*\(/g) || [];
        functionMatches.forEach(match => {
            const name = match.match(/function\s+(\w+)/)[1];
            features.functions.push({
                name: name,
                line: this.getLineNumber(code, match),
                semantic: this.analyzeFunctionSemantics(code, name)
            });
        });
        
        // Extract classes
        const classMatches = code.match(/class\s+(\w+)/g) || [];
        classMatches.forEach(match => {
            const name = match.match(/class\s+(\w+)/)[1];
            features.classes.push({
                name: name,
                line: this.getLineNumber(code, match),
                semantic: this.analyzeClassSemantics(code, name)
            });
        });
        
        // Extract variables
        const varMatches = code.match(/(?:const|let|var)\s+(\w+)/g) || [];
        varMatches.forEach(match => {
            const name = match.match(/(?:const|let|var)\s+(\w+)/)[1];
            features.variables.push({
                name: name,
                line: this.getLineNumber(code, match),
                semantic: this.analyzeVariableSemantics(code, name)
            });
        });
        
        // Extract patterns
        features.patterns = this.extractCodePatterns(code);
        
        // Extract concepts
        features.concepts = this.extractConcepts(code);
        
        return features;
    }

    extractStructuralFeatures(code) {
        const structure = {
            complexity: this.calculateComplexity(code),
            patterns: this.identifyStructuralPatterns(code),
            dependencies: this.extractDependencies(code),
            architecture: this.detectArchitecture(code)
        };
        
        return structure;
    }

    extractAWSFeatures(code) {
        const aws = {
            services: [],
            patterns: [],
            integrations: []
        };
        
        // Extract AWS services
        Object.entries(this.searchPatterns.aws).forEach(([key, pattern]) => {
            if (pattern.pattern.test(code)) {
                aws.services.push({
                    service: pattern.service,
                    occurrences: this.countOccurrences(code, pattern.pattern),
                    context: this.extractServiceContext(code, pattern.service)
                });
            }
        });
        
        // Extract AWS patterns
        aws.patterns = this.extractAWSPatterns(code);
        
        // Extract integrations
        aws.integrations = this.extractAWSIntegrations(code);
        
        return aws;
    }

    extractIntentFeatures(code) {
        const intent = {
            categories: [],
            purposes: [],
            behaviors: []
        };
        
        // Extract intent categories
        this.searchPatterns.intent.forEach(pattern => {
            if (pattern.pattern.test(code)) {
                intent.categories.push({
                    category: pattern.category,
                    confidence: this.calculateIntentConfidence(code, pattern),
                    examples: this.extractIntentExamples(code, pattern.category)
                });
            }
        });
        
        // Extract purposes
        intent.purposes = this.extractPurposes(code);
        
        // Extract behaviors
        intent.behaviors = this.extractBehaviors(code);
        
        return intent;
    }

    performSemanticSearch(query) {
        if (!query.trim()) return;
        
        const results = this.searchSemantic(query);
        this.displaySearchResults(results);
        this.addToSearchHistory(query);
    }

    searchSemantic(query) {
        const results = [];
        const queryLower = query.toLowerCase();
        
        // Search by intent
        const intentResults = this.searchByIntent(query);
        results.push(...intentResults);
        
        // Search by structure
        const structureResults = this.searchByStructure(query);
        results.push(...structureResults);
        
        // Search by AWS services
        const awsResults = this.searchByAWS(query);
        results.push(...awsResults);
        
        // Search by concepts
        const conceptResults = this.searchByConcepts(query);
        results.push(...conceptResults);
        
        // Search by patterns
        const patternResults = this.searchByPatterns(query);
        results.push(...patternResults);
        
        // Deduplicate and rank results
        return this.rankAndDeduplicateResults(results, query);
    }

    searchByIntent(query) {
        const results = [];
        const queryLower = query.toLowerCase();
        
        this.searchIndex.forEach((index, filePath) => {
            if (index.intent && index.intent.categories) {
                index.intent.categories.forEach(category => {
                    if (category.category.includes(queryLower) || 
                        this.calculateSemanticSimilarity(queryLower, category.category) > 0.7) {
                        results.push({
                            type: 'intent',
                            filePath: filePath,
                            category: category.category,
                            confidence: category.confidence,
                            examples: category.examples,
                            relevance: this.calculateRelevance(query, category.category)
                        });
                    }
                });
            }
        });
        
        return results;
    }

    searchByStructure(query) {
        const results = [];
        const queryLower = query.toLowerCase();
        
        this.searchIndex.forEach((index, filePath) => {
            if (index.semantic) {
                // Search functions
                if (queryLower.includes('function') || queryLower.includes('method')) {
                    index.semantic.functions.forEach(func => {
                        if (this.matchesQuery(func.semantic.purpose, query) ||
                            this.matchesQuery(func.name, query)) {
                            results.push({
                                type: 'structure',
                                subtype: 'function',
                                filePath: filePath,
                                name: func.name,
                                line: func.line,
                                purpose: func.semantic.purpose,
                                relevance: this.calculateRelevance(query, func.semantic.purpose)
                            });
                        }
                    });
                }
                
                // Search classes
                if (queryLower.includes('class') || queryLower.includes('object')) {
                    index.semantic.classes.forEach(cls => {
                        if (this.matchesQuery(cls.semantic.purpose, query) ||
                            this.matchesQuery(cls.name, query)) {
                            results.push({
                                type: 'structure',
                                subtype: 'class',
                                filePath: filePath,
                                name: cls.name,
                                line: cls.line,
                                purpose: cls.semantic.purpose,
                                relevance: this.calculateRelevance(query, cls.semantic.purpose)
                            });
                        }
                    });
                }
            }
        });
        
        return results;
    }

    searchByAWS(query) {
        const results = [];
        const queryLower = query.toLowerCase();
        
        this.searchIndex.forEach((index, filePath) => {
            if (index.aws && index.aws.services) {
                index.aws.services.forEach(service => {
                    if (queryLower.includes(service.service.toLowerCase()) ||
                        this.calculateSemanticSimilarity(queryLower, service.service.toLowerCase()) > 0.6) {
                        results.push({
                            type: 'aws',
                            filePath: filePath,
                            service: service.service,
                            occurrences: service.occurrences,
                            context: service.context,
                            relevance: this.calculateRelevance(query, service.service)
                        });
                    }
                });
            }
        });
        
        return results;
    }

    searchByConcepts(query) {
        const results = [];
        
        this.searchIndex.forEach((index, filePath) => {
            if (index.semantic && index.semantic.concepts) {
                index.semantic.concepts.forEach(concept => {
                    if (this.matchesQuery(concept, query)) {
                        results.push({
                            type: 'concept',
                            filePath: filePath,
                            concept: concept,
                            relevance: this.calculateRelevance(query, concept)
                        });
                    }
                });
            }
        });
        
        return results;
    }

    searchByPatterns(query) {
        const results = [];
        
        this.searchIndex.forEach((index, filePath) => {
            if (index.semantic && index.semantic.patterns) {
                index.semantic.patterns.forEach(pattern => {
                    if (this.matchesQuery(pattern.name, query) ||
                        this.matchesQuery(pattern.description, query)) {
                        results.push({
                            type: 'pattern',
                            filePath: filePath,
                            pattern: pattern,
                            relevance: this.calculateRelevance(query, pattern.description)
                        });
                    }
                });
            }
        });
        
        return results;
    }

    displaySearchResults(results) {
        const container = document.getElementById('semantic-search-results');
        container.innerHTML = '';
        
        if (results.length === 0) {
            container.innerHTML = '<div class="no-results">No semantic matches found. Try different keywords.</div>';
            return;
        }
        
        // Group results by type
        const groupedResults = this.groupResultsByType(results);
        
        Object.entries(groupedResults).forEach(([type, typeResults]) => {
            const section = document.createElement('div');
            section.className = 'results-section';
            section.innerHTML = `<h4>${type.charAt(0).toUpperCase() + type.slice(1)} (${typeResults.length})</h4>`;
            
            typeResults.forEach(result => {
                const resultElement = this.createResultElement(result);
                section.appendChild(resultElement);
            });
            
            container.appendChild(section);
        });
    }

    createResultElement(result) {
        const element = document.createElement('div');
        element.className = 'semantic-result';
        
        let content = '';
        
        switch (result.type) {
            case 'intent':
                content = `
                    <div class="result-header">
                        <span class="result-type intent">${result.category}</span>
                        <span class="result-confidence">${Math.round(result.confidence * 100)}%</span>
                    </div>
                    <div class="result-content">
                        <strong>${result.filePath}</strong>
                        <p>${result.examples.join(', ')}</p>
                    </div>
                `;
                break;
                
            case 'structure':
                content = `
                    <div class="result-header">
                        <span class="result-type structure">${result.subtype}</span>
                        <span class="result-line">Line ${result.line}</span>
                    </div>
                    <div class="result-content">
                        <strong>${result.name}</strong>
                        <p>${result.purpose}</p>
                    </div>
                `;
                break;
                
            case 'aws':
                content = `
                    <div class="result-header">
                        <span class="result-type aws">AWS ${result.service}</span>
                        <span class="result-occurrences">${result.occurrences} occurrences</span>
                    </div>
                    <div class="result-content">
                        <strong>${result.filePath}</strong>
                        <p>${result.context.join(', ')}</p>
                    </div>
                `;
                break;
                
            case 'concept':
                content = `
                    <div class="result-header">
                        <span class="result-type concept">Concept</span>
                    </div>
                    <div class="result-content">
                        <strong>${result.concept}</strong>
                        <p>${result.filePath}</p>
                    </div>
                `;
                break;
                
            case 'pattern':
                content = `
                    <div class="result-header">
                        <span class="result-type pattern">Pattern</span>
                    </div>
                    <div class="result-content">
                        <strong>${result.pattern.name}</strong>
                        <p>${result.pattern.description}</p>
                    </div>
                `;
                break;
        }
        
        element.innerHTML = content;
        
        // Add click handler to navigate to result
        element.addEventListener('click', () => {
            this.navigateToResult(result);
        });
        
        return element;
    }

    navigateToResult(result) {
        if (result.line && this.ide.editor) {
            // Navigate to the specific line
            this.ide.editor.setCursor(result.line - 1, 0);
            this.ide.editor.focus();
        }
        
        // Hide search panel
        this.hideSemanticSearch();
    }

    groupResultsByType(results) {
        const grouped = {};
        results.forEach(result => {
            if (!grouped[result.type]) {
                grouped[result.type] = [];
            }
            grouped[result.type].push(result);
        });
        
        // Sort each group by relevance
        Object.keys(grouped).forEach(type => {
            grouped[type].sort((a, b) => (b.relevance || 0) - (a.relevance || 0));
        });
        
        return grouped;
    }

    rankAndDeduplicateResults(results, query) {
        // Remove duplicates
        const uniqueResults = [];
        const seen = new Set();
        
        results.forEach(result => {
            const key = `${result.type}-${result.filePath}-${result.name || result.category || result.concept}`;
            if (!seen.has(key)) {
                seen.add(key);
                uniqueResults.push(result);
            }
        });
        
        // Sort by relevance
        return uniqueResults.sort((a, b) => (b.relevance || 0) - (a.relevance || 0));
    }

    calculateRelevance(query, text) {
        const queryWords = query.toLowerCase().split(/\s+/);
        const textWords = text.toLowerCase().split(/\s+/);
        
        let matches = 0;
        queryWords.forEach(qWord => {
            textWords.forEach(tWord => {
                if (tWord.includes(qWord) || qWord.includes(tWord)) {
                    matches++;
                }
            });
        });
        
        return matches / queryWords.length;
    }

    calculateSemanticSimilarity(text1, text2) {
        const words1 = new Set(text1.toLowerCase().split(/\s+/));
        const words2 = new Set(text2.toLowerCase().split(/\s+/));
        
        const intersection = new Set([...words1].filter(x => words2.has(x)));
        const union = new Set([...words1, ...words2]);
        
        return intersection.size / union.size;
    }

    matchesQuery(text, query) {
        if (!text || !query) return false;
        const textLower = text.toLowerCase();
        const queryLower = query.toLowerCase();
        
        return textLower.includes(queryLower) || 
               this.calculateSemanticSimilarity(textLower, queryLower) > 0.5;
    }

    showSearchSuggestions(query) {
        if (query.length < 2) return;
        
        const suggestions = this.generateSearchSuggestions(query);
        this.displaySearchSuggestions(suggestions);
    }

    generateSearchSuggestions(query) {
        const suggestions = [];
        const queryLower = query.toLowerCase();
        
        // Intent-based suggestions
        this.searchPatterns.intent.forEach(pattern => {
            if (pattern.category.includes(queryLower)) {
                suggestions.push({
                    text: pattern.category,
                    type: 'intent',
                    description: `Find ${pattern.category} related code`
                });
            }
        });
        
        // AWS service suggestions
        this.searchPatterns.aws.forEach(pattern => {
            if (pattern.service.toLowerCase().includes(queryLower)) {
                suggestions.push({
                    text: `AWS ${pattern.service}`,
                    type: 'aws',
                    description: `Find ${pattern.service} integration code`
                });
            }
        });
        
        return suggestions.slice(0, 5); // Limit to 5 suggestions
    }

    displaySearchSuggestions(suggestions) {
        const container = document.getElementById('semantic-search-suggestions');
        if (!container) return;
        
        if (suggestions.length === 0) {
            container.style.display = 'none';
            return;
        }
        
        container.style.display = 'block';
        const chipsContainer = container.querySelector('.suggestion-chips');
        chipsContainer.innerHTML = '';
        
        suggestions.forEach(suggestion => {
            const chip = document.createElement('span');
            chip.className = 'suggestion-chip';
            chip.textContent = suggestion.text;
            chip.title = suggestion.description;
            
            chip.addEventListener('click', () => {
                document.getElementById('semantic-search-input').value = suggestion.text;
                this.performSemanticSearch(suggestion.text);
            });
            
            chipsContainer.appendChild(chip);
        });
    }

    switchFilter(filter) {
        // Update filter button states
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        // Apply filter to current results
        this.applyFilter(filter);
    }

    applyFilter(filter) {
        const results = document.querySelectorAll('.semantic-result');
        
        results.forEach(result => {
            const shouldShow = filter === 'all' || 
                             result.classList.contains(filter) ||
                             result.querySelector('.result-type').classList.contains(filter);
            
            result.style.display = shouldShow ? 'block' : 'none';
        });
    }

    toggleSemanticSearch() {
        const panel = document.getElementById('semantic-search-panel');
        if (panel.classList.contains('hidden')) {
            this.showSemanticSearch();
        } else {
            this.hideSemanticSearch();
        }
    }

    showSemanticSearch() {
        const panel = document.getElementById('semantic-search-panel');
        panel.classList.remove('hidden');
        document.getElementById('semantic-search-input').focus();
        
        // Load recent searches
        this.loadRecentSearches();
    }

    hideSemanticSearch() {
        const panel = document.getElementById('semantic-search-panel');
        panel.classList.add('hidden');
        
        // Clear suggestions
        const suggestions = document.getElementById('semantic-search-suggestions');
        if (suggestions) {
            suggestions.style.display = 'none';
        }
    }

    addToSearchHistory(query) {
        this.searchHistory.unshift({
            query: query,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 20 searches
        if (this.searchHistory.length > 20) {
            this.searchHistory = this.searchHistory.slice(0, 20);
        }
        
        this.saveSearchHistory();
    }

    loadRecentSearches() {
        const recent = this.searchHistory.slice(0, 5);
        if (recent.length === 0) return;
        
        const container = document.getElementById('semantic-search-suggestions');
        const recentSection = document.createElement('div');
        recentSection.innerHTML = '<h4>Recent Searches</h4>';
        
        const chipsContainer = document.createElement('div');
        chipsContainer.className = 'suggestion-chips';
        
        recent.forEach(search => {
            const chip = document.createElement('span');
            chip.className = 'suggestion-chip recent';
            chip.textContent = search.query;
            chip.title = `Searched ${new Date(search.timestamp).toLocaleString()}`;
            
            chip.addEventListener('click', () => {
                document.getElementById('semantic-search-input').value = search.query;
                this.performSemanticSearch(search.query);
            });
            
            chipsContainer.appendChild(chip);
        });
        
        recentSection.appendChild(chipsContainer);
        container.appendChild(recentSection);
    }

    saveSearchHistory() {
        localStorage.setItem('amazonq-ide-semantic-search-history', JSON.stringify(this.searchHistory));
    }

    loadSearchHistory() {
        const stored = localStorage.getItem('amazonq-ide-semantic-search-history');
        if (stored) {
            this.searchHistory = JSON.parse(stored);
        }
    }

    // Helper methods for semantic analysis
    getLineNumber(code, match) {
        const lines = code.split('\n');
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].includes(match)) {
                return i + 1;
            }
        }
        return 1;
    }

    extractFunctionCode(code, functionName) {
        const regex = new RegExp(`function\\s+${functionName}\\s*\\([^)]*\\)\\s*{[^}]*}`, 'g');
        const match = code.match(regex);
        return match ? match[0] : '';
    }

    extractClassCode(code, className) {
        const regex = new RegExp(`class\\s+${className}\\s*{[^}]*}`, 'g');
        const match = code.match(regex);
        return match ? match[0] : '';
    }

    findVariableUsage(code, variableName) {
        const regex = new RegExp(`\\b${variableName}\\b`, 'g');
        const matches = code.match(regex);
        return matches || [];
    }

    analyzeFunctionSemantics(code, functionName) {
        const functionCode = this.extractFunctionCode(code, functionName);
        return {
            purpose: this.detectFunctionPurpose(functionCode),
            complexity: this.calculateFunctionComplexity(functionCode),
            patterns: this.identifyFunctionPatterns(functionCode),
            concepts: this.extractFunctionConcepts(functionCode)
        };
    }

    analyzeClassSemantics(code, className) {
        const classCode = this.extractClassCode(code, className);
        return {
            purpose: this.detectClassPurpose(classCode),
            responsibilities: this.extractClassResponsibilities(classCode),
            patterns: this.identifyClassPatterns(classCode),
            relationships: this.extractClassRelationships(classCode)
        };
    }

    analyzeVariableSemantics(code, variableName) {
        const usage = this.findVariableUsage(code, variableName);
        return {
            purpose: this.detectVariablePurpose(usage),
            type: this.inferVariableType(usage),
            scope: this.detectVariableScope(code, variableName),
            lifecycle: this.analyzeVariableLifecycle(usage)
        };
    }

    detectFunctionPurpose(functionCode) {
        // Analyze function code to determine purpose
        if (/return|result/.test(functionCode)) return 'data-processing';
        if (/error|exception|catch/.test(functionCode)) return 'error-handling';
        if (/validate|check/.test(functionCode)) return 'validation';
        if (/save|store|write/.test(functionCode)) return 'data-persistence';
        if (/load|read|fetch/.test(functionCode)) return 'data-retrieval';
        return 'general-purpose';
    }

    detectClassPurpose(classCode) {
        if (/service|api/.test(classCode)) return 'service-layer';
        if (/model|entity/.test(classCode)) return 'data-model';
        if (/controller|handler/.test(classCode)) return 'controller';
        if (/util|helper/.test(classCode)) return 'utility';
        return 'general-class';
    }

    detectVariablePurpose(usage) {
        if (usage.length === 0) return 'unused';
        if (/config|setting/.test(usage.join(' '))) return 'configuration';
        if (/temp|tmp/.test(usage.join(' '))) return 'temporary';
        if (/result|response/.test(usage.join(' '))) return 'data-holder';
        return 'general-variable';
    }

    calculateFunctionComplexity(functionCode) {
        // Simple complexity calculation
        const complexity = (functionCode.match(/if|for|while|switch|catch/g) || []).length;
        return Math.min(complexity, 10); // Cap at 10
    }

    calculateComplexity(code) {
        const lines = code.split('\n').length;
        const complexity = (code.match(/if|for|while|switch|catch/g) || []).length;
        return {
            lines: lines,
            complexity: complexity,
            ratio: complexity / Math.max(lines, 1)
        };
    }

    extractCodePatterns(code) {
        const patterns = [];
        
        // Common patterns
        if (/async\s+function.*await/.test(code)) {
            patterns.push({ name: 'async-await', description: 'Async/await pattern' });
        }
        if (/\.then\(.*\.catch\(/.test(code)) {
            patterns.push({ name: 'promise-chain', description: 'Promise chaining pattern' });
        }
        if (/try\s*{.*catch/.test(code)) {
            patterns.push({ name: 'try-catch', description: 'Error handling pattern' });
        }
        
        return patterns;
    }

    extractConcepts(code) {
        const concepts = [];
        
        // Extract programming concepts
        if (/function|method/.test(code)) concepts.push('functions');
        if (/class|object/.test(code)) concepts.push('object-oriented');
        if (/async|await|promise/.test(code)) concepts.push('asynchronous');
        if (/import|export|require/.test(code)) concepts.push('modules');
        if (/test|spec|mock/.test(code)) concepts.push('testing');
        
        return concepts;
    }

    identifyStructuralPatterns(code) {
        return {
            hasClasses: /class\s+\w+/.test(code),
            hasFunctions: /function\s+\w+/.test(code),
            hasAsyncCode: /async|await/.test(code),
            hasErrorHandling: /try\s*{|catch\s*\(/.test(code),
            hasImports: /import\s+|require\s*\(/.test(code)
        };
    }

    extractDependencies(code) {
        const dependencies = [];
        const importMatches = code.match(/import\s+.*from\s+['"]([^'"]+)['"]/g) || [];
        importMatches.forEach(match => {
            const dep = match.match(/from\s+['"]([^'"]+)['"]/)[1];
            dependencies.push(dep);
        });
        return dependencies;
    }

    detectArchitecture(code) {
        if (/class\s+\w+.*extends/.test(code)) return 'object-oriented';
        if (/function\s+\w+.*function/.test(code)) return 'functional';
        if (/module\.exports|exports\./.test(code)) return 'commonjs';
        if (/import\s+.*from/.test(code)) return 'es6-modules';
        return 'procedural';
    }

    extractAWSPatterns(code) {
        const patterns = [];
        
        if (/lambda/i.test(code)) {
            patterns.push({ name: 'lambda-handler', description: 'AWS Lambda function handler' });
        }
        if (/s3/i.test(code)) {
            patterns.push({ name: 's3-operations', description: 'S3 bucket operations' });
        }
        if (/dynamodb/i.test(code)) {
            patterns.push({ name: 'dynamodb-operations', description: 'DynamoDB operations' });
        }
        
        return patterns;
    }

    extractAWSIntegrations(code) {
        const integrations = [];
        
        if (/aws-sdk|@aws-sdk/.test(code)) {
            integrations.push('aws-sdk');
        }
        if (/serverless|sam/.test(code)) {
            integrations.push('serverless-framework');
        }
        if (/cloudformation/i.test(code)) {
            integrations.push('cloudformation');
        }
        
        return integrations;
    }

    extractServiceContext(code, service) {
        const contexts = [];
        const lines = code.split('\n');
        
        lines.forEach((line, index) => {
            if (line.toLowerCase().includes(service.toLowerCase())) {
                contexts.push(`Line ${index + 1}: ${line.trim()}`);
            }
        });
        
        return contexts.slice(0, 3); // Limit to 3 contexts
    }

    extractIntentExamples(code, category) {
        const examples = [];
        const lines = code.split('\n');
        
        lines.forEach((line, index) => {
            if (this.searchPatterns.intent.find(p => p.category === category)?.pattern.test(line)) {
                examples.push(`Line ${index + 1}: ${line.trim()}`);
            }
        });
        
        return examples.slice(0, 2); // Limit to 2 examples
    }

    calculateIntentConfidence(code, pattern) {
        const matches = (code.match(pattern.pattern) || []).length;
        const totalLines = code.split('\n').length;
        return Math.min(matches / Math.max(totalLines / 10, 1), 1);
    }

    extractPurposes(code) {
        const purposes = [];
        
        if (/return|result/.test(code)) purposes.push('data-processing');
        if (/save|store/.test(code)) purposes.push('data-persistence');
        if (/load|fetch/.test(code)) purposes.push('data-retrieval');
        if (/validate|check/.test(code)) purposes.push('validation');
        if (/transform|convert/.test(code)) purposes.push('data-transformation');
        
        return purposes;
    }

    extractBehaviors(code) {
        const behaviors = [];
        
        if (/async|await/.test(code)) behaviors.push('asynchronous');
        if (/recursive|recursion/.test(code)) behaviors.push('recursive');
        if (/cache|memoize/.test(code)) behaviors.push('caching');
        if (/retry|retries/.test(code)) behaviors.push('retry-logic');
        
        return behaviors;
    }

    identifyFunctionPatterns(functionCode) {
        const patterns = [];
        
        if (/async/.test(functionCode)) patterns.push('async');
        if (/return\s+new\s+Promise/.test(functionCode)) patterns.push('promise-returning');
        if (/throw\s+new\s+Error/.test(functionCode)) patterns.push('error-throwing');
        if (/callback/.test(functionCode)) patterns.push('callback-based');
        
        return patterns;
    }

    extractFunctionConcepts(functionCode) {
        const concepts = [];
        
        if (/await/.test(functionCode)) concepts.push('async-await');
        if (/Promise/.test(functionCode)) concepts.push('promises');
        if (/callback/.test(functionCode)) concepts.push('callbacks');
        if (/destructuring/.test(functionCode)) concepts.push('destructuring');
        
        return concepts;
    }

    identifyClassPatterns(classCode) {
        const patterns = [];
        
        if (/extends/.test(classCode)) patterns.push('inheritance');
        if (/static/.test(classCode)) patterns.push('static-methods');
        if (/private|#/.test(classCode)) patterns.push('encapsulation');
        if (/get\s+\w+\s*\(|set\s+\w+\s*\(/.test(classCode)) patterns.push('getters-setters');
        
        return patterns;
    }

    extractClassResponsibilities(classCode) {
        const responsibilities = [];
        
        if (/constructor/.test(classCode)) responsibilities.push('initialization');
        if (/render|display/.test(classCode)) responsibilities.push('presentation');
        if (/save|load/.test(classCode)) responsibilities.push('data-management');
        if (/validate/.test(classCode)) responsibilities.push('validation');
        
        return responsibilities;
    }

    extractClassRelationships(classCode) {
        const relationships = [];
        
        if (/extends/.test(classCode)) relationships.push('inheritance');
        if (/implements/.test(classCode)) relationships.push('interface-implementation');
        if (/new\s+\w+/.test(classCode)) relationships.push('composition');
        
        return relationships;
    }

    inferVariableType(usage) {
        if (usage.length === 0) return 'unknown';
        
        const usageText = usage.join(' ').toLowerCase();
        
        if (/array|\[\]/.test(usageText)) return 'array';
        if (/object|\{\}/.test(usageText)) return 'object';
        if (/string|'|"/.test(usageText)) return 'string';
        if (/number|\d+/.test(usageText)) return 'number';
        if (/boolean|true|false/.test(usageText)) return 'boolean';
        
        return 'mixed';
    }

    detectVariableScope(code, variableName) {
        const lines = code.split('\n');
        let scope = 'global';
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            
            if (line.includes(`function`) && line.includes(variableName)) {
                scope = 'function-parameter';
                break;
            }
            
            if (line.includes(`const ${variableName}`) || 
                line.includes(`let ${variableName}`) || 
                line.includes(`var ${variableName}`)) {
                
                // Check if inside a function
                let insideFunction = false;
                for (let j = 0; j < i; j++) {
                    if (lines[j].includes('function') && !lines[j].includes('}')) {
                        insideFunction = true;
                    }
                    if (lines[j].includes('}') && insideFunction) {
                        insideFunction = false;
                    }
                }
                
                scope = insideFunction ? 'function-local' : 'module-local';
                break;
            }
        }
        
        return scope;
    }

    analyzeVariableLifecycle(usage) {
        if (usage.length === 0) return 'unused';
        if (usage.length === 1) return 'single-use';
        if (usage.length > 5) return 'frequently-used';
        return 'moderate-use';
    }

    countOccurrences(code, pattern) {
        const matches = code.match(pattern);
        return matches ? matches.length : 0;
    }

    detectLanguage() {
        if (!this.ide.editor) return 'javascript';
        
        const mode = this.ide.editor.getOption('mode');
        if (typeof mode === 'string') {
            return mode;
        }
        
        return 'javascript';
    }

    getCurrentFilePath() {
        if (this.ide.activeTab && this.ide.activeTab.filePath) {
            return this.ide.activeTab.filePath;
        }
        
        return 'current-file';
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SemanticSearch;
}
