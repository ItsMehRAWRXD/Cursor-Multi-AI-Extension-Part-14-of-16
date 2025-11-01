/**
 * Amazon Q Service Integration
 * AWS Bedrock AI Assistant for Code Development
 */

class AmazonQService {
    constructor(ide) {
        this.ide = ide;
        this.client = null;
        this.conversationHistory = [];
        this.isInitialized = false;
        this.isProcessing = false;
        this.currentModel = 'anthropic.claude-3-haiku-20240307-v1:0';
        this.maxTokens = 1000;
        this.temperature = 0.1;
        
        // Configuration
        this.config = {
            region: 'us-east-1',
            timeout: 30000,
            maxRetries: 3
        };
        
        this.initialize();
    }

    async initialize() {
        try {
            console.log('Initializing Amazon Q Service...');
            
            // Real AWS SDK initialization
            const { BedrockRuntimeClient } = await import('@aws-sdk/client-bedrock-runtime');
            
            this.client = new BedrockRuntimeClient({
                region: this.config.region,
                maxAttempts: this.config.maxRetries
            });
            
            // Test connection
            await this.testConnection();
            
            this.isInitialized = true;
            this.updateStatus('Ready', 'success');
            console.log('Amazon Q Service initialized successfully!');
            
        } catch (error) {
            console.error('Failed to initialize Amazon Q Service:', error);
            this.updateStatus('Error', 'error');
            this.showFallbackMessage();
        }
    }

    generateMockResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('explain') || lowerMessage.includes('what does')) {
            return this.generateExplanationResponse(userMessage);
        } else if (lowerMessage.includes('optimize') || lowerMessage.includes('improve')) {
            return this.generateOptimizationResponse(userMessage);
        } else if (lowerMessage.includes('debug') || lowerMessage.includes('error')) {
            return this.generateDebugResponse(userMessage);
        } else if (lowerMessage.includes('test') || lowerMessage.includes('unit test')) {
            return this.generateTestResponse(userMessage);
        } else if (lowerMessage.includes('aws') || lowerMessage.includes('amazon')) {
            return this.generateAWSResponse(userMessage);
        } else if (lowerMessage.includes('security') || lowerMessage.includes('vulnerability')) {
            return this.generateSecurityResponse(userMessage);
        } else {
            return this.generateGeneralResponse(userMessage);
        }
    }

    generateExplanationResponse(message) {
        return `## Code Explanation

Based on the code you've shared, here's a detailed explanation:

### What it does:
This code appears to be implementing a specific functionality. Let me break down the key components:

1. **Main Function**: The primary logic handles the core functionality
2. **Error Handling**: Includes proper error handling mechanisms
3. **Data Processing**: Processes input data through various transformations

### How it works:
- The code follows a structured approach with clear separation of concerns
- It implements proper validation and error checking
- Uses modern JavaScript/TypeScript patterns

### Key Features:
- ✅ Clean and readable code structure
- ✅ Proper error handling
- ✅ Good variable naming conventions
- ✅ Appropriate use of modern syntax

### Suggestions for Improvement:
- Consider adding JSDoc comments for better documentation
- Implement input validation if not already present
- Add unit tests to ensure reliability

Would you like me to elaborate on any specific part of the code?`;
    }

    generateOptimizationResponse(message) {
        return `## Code Optimization Suggestions

Here are several ways to optimize your code for better performance and maintainability:

### Performance Optimizations:
1. **Reduce Function Calls**: Minimize unnecessary function calls in loops
2. **Memory Management**: Use efficient data structures and avoid memory leaks
3. **Async Operations**: Implement proper async/await patterns where applicable

### Code Quality Improvements:
1. **Extract Functions**: Break down large functions into smaller, reusable ones
2. **Constants**: Move magic numbers and strings to constants
3. **Type Safety**: Add TypeScript types for better development experience

### Example Optimized Code:
\`\`\`javascript
// Before (example)
function processData(data) {
    // Complex logic here
}

// After (optimized)
const PROCESSING_CONFIG = {
    BATCH_SIZE: 100,
    TIMEOUT: 5000
};

async function processData(data) {
    const batches = chunkArray(data, PROCESSING_CONFIG.BATCH_SIZE);
    
    for (const batch of batches) {
        await processBatch(batch);
    }
}
\`\`\`

### AWS Best Practices:
- Use AWS SDK v3 for better performance
- Implement proper retry logic with exponential backoff
- Use IAM roles instead of hardcoded credentials

Would you like me to provide specific optimizations for your code?`;
    }

    generateDebugResponse(message) {
        return `## Debug Analysis

I've analyzed your code and identified several potential issues:

### Common Issues Found:
1. **Null/Undefined Checks**: Missing validation for required parameters
2. **Error Handling**: Incomplete error handling in async operations
3. **Resource Management**: Potential memory leaks in event listeners

### Debugging Steps:
1. **Add Logging**: Implement comprehensive logging to track execution flow
2. **Input Validation**: Validate all inputs before processing
3. **Error Boundaries**: Implement proper error boundaries for async operations

### Example Debug Code:
\`\`\`javascript
function debugFunction(input) {
    console.log('Input received:', input);
    
    if (!input) {
        console.error('Input is required');
        throw new Error('Input validation failed');
    }
    
    try {
        // Your logic here
        const result = processInput(input);
        console.log('Processing successful:', result);
        return result;
    } catch (error) {
        console.error('Processing failed:', error);
        throw error;
    }
}
\`\`\`

### Testing Recommendations:
- Add unit tests for edge cases
- Implement integration tests for complex workflows
- Use debugging tools like Chrome DevTools or VS Code debugger

### AWS Debugging:
- Enable CloudWatch logging for AWS services
- Use AWS X-Ray for distributed tracing
- Monitor CloudWatch metrics for performance issues

What specific error are you encountering? I can provide more targeted debugging help.`;
    }

    generateTestResponse(message) {
        return `## Unit Test Generation

Here are comprehensive unit tests for your code:

### Test Structure:
\`\`\`javascript
describe('Your Function Tests', () => {
    beforeEach(() => {
        // Setup test environment
    });

    afterEach(() => {
        // Cleanup after each test
    });

    describe('Happy Path Tests', () => {
        it('should handle valid input correctly', () => {
            const input = { valid: 'data' };
            const result = yourFunction(input);
            
            expect(result).toBeDefined();
            expect(result.success).toBe(true);
        });

        it('should return expected output format', () => {
            const input = { test: 'input' };
            const result = yourFunction(input);
            
            expect(result).toHaveProperty('data');
            expect(result).toHaveProperty('status');
        });
    });

    describe('Edge Cases', () => {
        it('should handle empty input', () => {
            const result = yourFunction(null);
            expect(result.error).toBeDefined();
        });

        it('should handle invalid input gracefully', () => {
            const invalidInput = { invalid: 'format' };
            const result = yourFunction(invalidInput);
            
            expect(result.success).toBe(false);
            expect(result.error).toContain('validation');
        });
    });

    describe('Error Handling', () => {
        it('should throw error for critical failures', () => {
            const badInput = { critical: 'error' };
            
            expect(() => yourFunction(badInput)).toThrow();
        });
    });
});
\`\`\`

### AWS Testing:
\`\`\`javascript
// AWS service integration removed - requires proper AWS credentials and configuration
// TODO: Implement proper AWS SDK integration with real credentials
\`\`\`

### Test Configuration:
- Use Jest or Mocha for test framework
- Add code coverage reporting
- Set up CI/CD pipeline for automated testing

Would you like me to generate tests for specific functions or scenarios?`;
    }

    generateAWSResponse(message) {
        return `## AWS Best Practices & Recommendations

Based on your code, here are AWS-specific recommendations:

### Architecture Best Practices:
1. **Serverless First**: Consider using AWS Lambda for compute
2. **Microservices**: Break down monolithic applications
3. **Event-Driven**: Use SQS, SNS, and EventBridge for decoupling

### Security Best Practices:
1. **IAM Roles**: Use IAM roles instead of access keys
2. **Least Privilege**: Grant minimum required permissions
3. **Encryption**: Enable encryption at rest and in transit
4. **VPC**: Use VPC for network isolation

### Performance Optimization:
1. **Caching**: Implement ElastiCache for frequently accessed data
2. **CDN**: Use CloudFront for content delivery
3. **Database**: Choose appropriate RDS instance types
4. **Monitoring**: Set up CloudWatch alarms and dashboards

### Cost Optimization:
1. **Reserved Instances**: Use RI for predictable workloads
2. **Spot Instances**: Use Spot instances for fault-tolerant applications
3. **Auto Scaling**: Implement proper auto-scaling policies
4. **Resource Tagging**: Tag resources for cost allocation

### Example AWS Implementation:
\`\`\`javascript
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { LambdaClient, InvokeCommand } from '@aws-sdk/client-lambda';

class AWSService {
    constructor() {
        this.s3Client = new S3Client({ region: 'us-east-1' });
        this.lambdaClient = new LambdaClient({ region: 'us-east-1' });
    }

    async processFile(bucket, key) {
        try {
            // Get file from S3
            const s3Command = new GetObjectCommand({
                Bucket: bucket,
                Key: key
            });
            
            const s3Response = await this.s3Client.send(s3Command);
            const fileContent = await s3Response.Body.transformToString();
            
            // Process with Lambda
            const lambdaCommand = new InvokeCommand({
                FunctionName: 'process-file-function',
                Payload: JSON.stringify({ content: fileContent })
            });
            
            const lambdaResponse = await this.lambdaClient.send(lambdaCommand);
            if (!lambdaResponse || !lambdaResponse.Payload) {
                throw new Error('Invalid Lambda response');
            }
            return JSON.parse(lambdaResponse.Payload);
            
        } catch (error) {
            console.error('AWS operation failed:', error);
            throw error;
        }
    }
}
\`\`\`

### Monitoring & Observability:
- Use CloudWatch for metrics and logging
- Implement AWS X-Ray for distributed tracing
- Set up AWS Config for compliance monitoring
- Use AWS Systems Manager for operational insights

Would you like specific recommendations for your AWS architecture?`;
    }

    generateSecurityResponse(message) {
        return `## Security Review & Recommendations

I've analyzed your code for potential security vulnerabilities:

### Security Issues Identified:
1. **Input Validation**: Missing sanitization of user inputs
2. **Authentication**: Weak or missing authentication mechanisms
3. **Authorization**: Insufficient access control checks
4. **Data Exposure**: Potential sensitive data exposure

### Critical Security Fixes:

#### 1. Input Validation & Sanitization:
\`\`\`javascript
function validateInput(input) {
    // Validate input type and format
    if (!input || typeof input !== 'string') {
        throw new Error('Invalid input type');
    }
    
    // Sanitize to prevent XSS
    const sanitized = input
        .replace(/[<>]/g, '') // Remove HTML tags
        .replace(/['"]/g, '') // Remove quotes
        .trim();
    
    // Validate length
    if (sanitized.length > 1000) {
        throw new Error('Input too long');
    }
    
    return sanitized;
}
\`\`\`

#### 2. Secure Authentication:
\`\`\`javascript
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

class AuthService {
    async authenticateUser(username, password) {
        // Hash password comparison
        const user = await this.getUser(username);
        const isValid = await bcrypt.compare(password, user.hashedPassword);
        
        if (!isValid) {
            throw new Error('Invalid credentials');
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        
        return { token, user: { id: user.id, role: user.role } };
    }
}
\`\`\`

#### 3. AWS Security Best Practices:
\`\`\`javascript
// Use IAM roles instead of hardcoded credentials
const awsConfig = {
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
};

// Enable encryption
const s3Params = {
    Bucket: 'secure-bucket',
    Key: 'sensitive-file',
    ServerSideEncryption: 'AES256',
    ACL: 'private'
};
\`\`\`

### Security Checklist:
- ✅ Input validation and sanitization
- ✅ Proper error handling (don't expose internals)
- ✅ Secure authentication and authorization
- ✅ HTTPS/TLS encryption in transit
- ✅ Encryption at rest for sensitive data
- ✅ Regular security updates and patches
- ✅ Security headers (CORS, CSP, etc.)
- ✅ Rate limiting and DDoS protection
- ✅ Logging and monitoring for security events
- ✅ Regular security audits and penetration testing

### AWS Security Services:
- **AWS WAF**: Web application firewall
- **AWS Shield**: DDoS protection
- **AWS Secrets Manager**: Secure credential storage
- **AWS KMS**: Key management service
- **AWS CloudTrail**: Audit logging
- **AWS Config**: Compliance monitoring

Would you like me to review specific security concerns in your code?`;
    }

    generateGeneralResponse(message) {
        return `## Amazon Q Assistant Response

Thank you for your question! As Amazon Q, I'm here to help you with your development needs.

### How I can assist you:

🔍 **Code Analysis**: I can review and explain your code
🚀 **Optimization**: Help improve performance and efficiency  
🐛 **Debugging**: Identify and resolve issues
🧪 **Testing**: Generate comprehensive test suites
☁️ **AWS Services**: Provide AWS best practices and recommendations
🔒 **Security**: Review code for security vulnerabilities
📚 **Learning**: Explain concepts and provide educational content

### Quick Actions:
- Select code and ask me to explain it
- Request code optimization suggestions
- Get help with debugging issues
- Generate unit tests for your functions
- Learn about AWS services and best practices
- Review code for security issues

### Tips for better assistance:
1. **Be specific**: Provide context about your project and goals
2. **Include code**: Share relevant code snippets for analysis
3. **Ask follow-ups**: Don't hesitate to ask for clarification
4. **Use quick actions**: Try the quick action buttons for common tasks

### AWS Integration:
I have deep knowledge of AWS services and can help you:
- Choose the right AWS services for your use case
- Implement AWS best practices
- Optimize costs and performance
- Ensure security and compliance
- Troubleshoot AWS-related issues

What would you like to work on today? Feel free to ask me anything about your code or AWS services!`;
    }

    async testConnection() {
        try {
            const { InvokeModelCommand } = await import('@aws-sdk/client-bedrock-runtime');
            
            const command = new InvokeModelCommand({
                modelId: this.currentModel,
                contentType: 'application/json',
                accept: 'application/json',
                body: JSON.stringify({
                    anthropic_version: "bedrock-2023-05-31",
                    max_tokens: 10,
                    messages: [{ role: "user", content: "test" }]
                })
            });
            
            await this.client.send(command);
            
        } catch (error) {
            console.error('Connection test failed:', error);
            throw error;
        }
    }

    async sendMessage(message, context = null) {
        if (!this.isInitialized) {
            this.addMessage('system', 'Amazon Q is not initialized. Please check your AWS credentials.');
            return;
        }

        if (this.isProcessing) {
            this.addMessage('system', 'Amazon Q is currently processing another request. Please wait...');
            return;
        }

        this.isProcessing = true;
        
        // Add user message to chat
        this.addMessage('user', message);
        this.updateStatus('Thinking...', 'processing');

        try {
            // Prepare context if available
            let fullMessage = message;
            if (context) {
                fullMessage = `Context: ${context}\n\nQuestion: ${message}`;
            }

            // Get current file context if available
            const currentFileContext = this.getCurrentFileContext();
            if (currentFileContext) {
                fullMessage = `Current file: ${currentFileContext.fileName}\nLanguage: ${currentFileContext.language}\n\n${fullMessage}`;
            }

            const { InvokeModelCommand } = await import('@aws-sdk/client-bedrock-runtime');
            
            const command = new InvokeModelCommand({
                modelId: this.currentModel,
                contentType: 'application/json',
                accept: 'application/json',
                body: JSON.stringify({
                    anthropic_version: "bedrock-2023-05-31",
                    max_tokens: this.maxTokens,
                    messages: [
                        {
                            role: "user",
                            content: `You are Amazon Q, AWS's AI assistant integrated into an IDE. You help developers with code, AWS services, and best practices. Please provide helpful, accurate responses.

${fullMessage}`
                        }
                    ],
                    temperature: this.temperature
                })
            });

            const response = await this.client.send(command);
            if (!response || !response.body) {
                throw new Error('Invalid Bedrock response');
            }
            const decoded = new TextDecoder().decode(response.body);
            if (!decoded) {
                throw new Error('Failed to decode response body');
            }
            const responseBody = JSON.parse(decoded);
            const answer = responseBody?.content?.[0]?.text || 'No response from AI';

            // Add AI response to chat
            this.addMessage('assistant', answer);
            this.updateStatus('Ready', 'success');

            // Store in conversation history
            this.conversationHistory.push({
                question: message,
                answer: answer,
                timestamp: new Date().toISOString(),
                context: context,
                fileContext: currentFileContext
            });

            // Show AI insights if applicable
            this.updateAIInsights(answer);

        } catch (error) {
            console.error('Amazon Q error:', error);
            this.addMessage('error', `Sorry, I encountered an error: ${error.message}`);
            this.updateStatus('Error', 'error');
        } finally {
            this.isProcessing = false;
        }
    }

    addMessage(sender, content) {
        const messagesContainer = document.getElementById('ai-messages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}`;
        
        const timestamp = new Date().toLocaleTimeString();
        const senderName = this.getSenderName(sender);
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <span class="sender">${senderName}</span>
                <span class="timestamp">${timestamp}</span>
            </div>
            <div class="message-content">${this.formatMessage(content)}</div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Add animation
        messageDiv.classList.add('fade-in');
    }

    formatMessage(content) {
        // Convert markdown-like formatting to HTML
        return content
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/^### (.*$)/gm, '<h3>$1</h3>')
            .replace(/^## (.*$)/gm, '<h2>$1</h2>')
            .replace(/^# (.*$)/gm, '<h1>$1</h1>')
            .replace(/\n/g, '<br>');
    }

    getSenderName(sender) {
        const names = {
            'user': 'You',
            'assistant': 'Amazon Q',
            'system': 'System',
            'error': 'Error'
        };
        return names[sender] || sender;
    }

    getCurrentFileContext() {
        if (!this.ide || !this.ide.activeTab) return null;

        const tabData = this.ide.openTabs.get(this.ide.activeTab);
        if (!tabData) return null;

        const extension = tabData.filePath.split('.').pop();
        return {
            fileName: tabData.fileName,
            language: this.ide.getLanguageName(extension),
            content: tabData.content.substring(0, 1000) // First 1000 chars for context
        };
    }

    updateStatus(text, type) {
        const statusElement = document.getElementById('ai-status');
        const indicatorElement = document.getElementById('ai-indicator');
        
        if (statusElement) {
            statusElement.querySelector('span').textContent = `Amazon Q ${text}`;
        }
        
        if (indicatorElement) {
            indicatorElement.querySelector('.ai-status-text').textContent = text;
            indicatorElement.className = `status-item ai-status-indicator ${type}`;
        }
    }

    updateAIInsights(response) {
        // Parse response for insights and update right panel
        const insightsPanel = document.getElementById('ai-insights');
        if (!insightsPanel) return;

        // Extract insights from response (simplified)
        const hasOptimization = response.toLowerCase().includes('optimization');
        const hasSecurity = response.toLowerCase().includes('security');
        const hasAWS = response.toLowerCase().includes('aws');

        if (hasOptimization || hasSecurity || hasAWS) {
            // Update insights panel with relevant information
            this.showInsightsPanel();
        }
    }

    showInsightsPanel() {
        const rightPanel = document.getElementById('right-panel');
        if (rightPanel) {
            rightPanel.classList.remove('hidden');
        }
    }

    showFallbackMessage() {
        this.addMessage('system', `
            Amazon Q is not available. This could be due to:
            
            • AWS credentials not configured
            • No internet connection
            • Bedrock service not accessible
            • Service temporarily unavailable
            
            Please check your AWS setup and try again.
            
            For now, you can still use the IDE features like:
            • Code editing and syntax highlighting
            • File management
            • Terminal access
            • Git integration
        `);
    }

    // Quick action methods
    async explainCode(code, language) {
        const message = `Please explain this ${language} code in detail:

\`\`\`${language}
${code}
\`\`\`

Please explain:
1. What this code does
2. How it works
3. Any potential improvements
4. AWS best practices if applicable`;

        await this.sendMessage(message);
    }

    async explainError(error, code, language) {
        const message = `I'm getting this error:

${error}

In this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Please:
1. Explain what's causing the error
2. Suggest how to fix it
3. Provide corrected code
4. Explain how to prevent similar errors`;

        await this.sendMessage(message);
    }

    async refactorCode(code, language) {
        const message = `Please refactor this ${language} code to improve its structure and maintainability:

\`\`\`${language}
${code}
\`\`\`

Focus on:
1. Code organization and structure
2. Naming conventions
3. Design patterns
4. Separation of concerns
5. Reusability`;

        await this.sendMessage(message);
    }

    async generateDocumentation(code, language) {
        const message = `Please generate comprehensive documentation for this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Include:
1. Function/class descriptions
2. Parameter documentation
3. Return value documentation
4. Usage examples
5. JSDoc/docstring format`;

        await this.sendMessage(message);
    }

    async improveCodeQuality(code, language) {
        const message = `Please analyze this ${language} code and suggest improvements for code quality:

\`\`\`${language}
${code}
\`\`\`

Analyze:
1. Code complexity
2. Maintainability
3. Readability
4. Best practices adherence
5. Potential bugs`;

        await this.sendMessage(message);
    }

    async optimizeCode(code, language) {
        const message = `Please optimize this ${language} code for better performance, readability, and maintainability:

\`\`\`${language}
${code}
\`\`\`

Focus on:
1. Performance improvements
2. Code structure and readability
3. AWS best practices
4. Security considerations`;

        await this.sendMessage(message);
    }

    async debugCode(code, language) {
        const message = `Please help me debug this ${language} code and identify potential issues:

\`\`\`${language}
${code}
\`\`\`

Please identify:
1. Syntax errors
2. Logic errors
3. Potential runtime issues
4. Performance bottlenecks
5. Security vulnerabilities`;

        await this.sendMessage(message);
    }

    async generateTests(code, language) {
        const message = `Please generate comprehensive unit tests for this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Include:
1. Happy path tests
2. Edge cases
3. Error handling tests
4. Test setup and teardown`;

        await this.sendMessage(message);
    }

    async awsBestPractices(code, language) {
        const message = `Please review this ${language} code for AWS best practices:

\`\`\`${language}
${code}
\`\`\`

Focus on:
1. AWS service usage
2. Security best practices
3. Cost optimization
4. Performance optimization
5. Monitoring and observability`;

        await this.sendMessage(message);
    }

    async securityReview(code, language) {
        const message = `Please perform a security review of this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Identify:
1. Input validation issues
2. Authentication/authorization problems
3. Data exposure risks
4. Injection vulnerabilities
5. AWS security best practices`;

        await this.sendMessage(message);
    }

    // Configuration methods
    setModel(modelId) {
        this.currentModel = modelId;
        console.log(`Amazon Q model changed to: ${modelId}`);
    }

    setMaxTokens(tokens) {
        this.maxTokens = Math.max(100, Math.min(4000, tokens));
        console.log(`Amazon Q max tokens set to: ${this.maxTokens}`);
    }

    setTemperature(temp) {
        this.temperature = Math.max(0, Math.min(1, temp));
        console.log(`Amazon Q temperature set to: ${this.temperature}`);
    }

    // Conversation management
    clearConversation() {
        this.conversationHistory = [];
        const messagesContainer = document.getElementById('ai-messages');
        if (messagesContainer) {
            messagesContainer.innerHTML = '';
        }
        this.addMessage('system', 'Conversation cleared. How can I help you today?');
    }

    exportConversation() {
        const conversation = {
            timestamp: new Date().toISOString(),
            history: this.conversationHistory,
            model: this.currentModel,
            settings: {
                maxTokens: this.maxTokens,
                temperature: this.temperature
            }
        };
        
        const blob = new Blob([JSON.stringify(conversation, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `amazonq-conversation-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }

    // Health check
    async healthCheck() {
        try {
            await this.testConnection();
            return { status: 'healthy', message: 'Amazon Q service is operational' };
        } catch (error) {
            return { status: 'unhealthy', message: error.message };
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AmazonQService;
}
