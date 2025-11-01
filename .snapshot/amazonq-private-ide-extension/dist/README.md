# Amazon Q Extension for Private IDE

Brings Amazon Q Developer directly to your private IDE with full AWS Bedrock integration. Get expert AWS guidance, code analysis, and best practices right in your editor.

## Features

### Core Functionality
- **Direct AWS Integration** - Uses AWS Bedrock for authentic Amazon Q responses
- **Code Analysis** - Explain, optimize, debug, and review your code
- **Interactive Chat** - Persistent conversation with Amazon Q
- **Context Aware** - Understands your current code and project structure
- **AWS Focused** - Specialized in AWS services, best practices, and security

### AI Capabilities
- **Code Explanation** - Detailed analysis of your code with AWS context
- **Code Optimization** - Performance improvements and AWS best practices
- **Debugging Assistant** - Find bugs and potential issues
- **Test Generation** - Create comprehensive unit tests with AWS mocking
- **Comment Generation** - Add comprehensive documentation
- **Security Review** - AWS security best practices and vulnerability assessment
- **AWS Best Practices** - Architectural recommendations and cost optimization

### Commands Available

#### Quick Actions
- `Ctrl+Shift+Q` - Ask Amazon Q a question
- `Ctrl+Shift+E` - Explain selected code
- `Ctrl+Shift+C` - Open interactive chat
- `Ctrl+Shift+B` - AWS best practices review

#### Right-Click Menu (Select Code First)
- **Explain This Code** - Get detailed explanations
- **Optimize Code** - Improve performance and readability
- **Debug Code** - Find potential issues
- **Generate Tests** - Create unit tests
- **Add Comments** - Generate documentation
- **AWS Best Practices** - Review for AWS standards
- **Security Review** - Security assessment

## Installation

### Option 1: Marketplace Installation
1. Open your IDE's extension marketplace
2. Search for "Amazon Q"
3. Install the extension
4. Configure AWS credentials

### Option 2: Manual Installation
1. Download the extension package
2. Open your IDE's extension manager
3. Install from local file
4. Configure AWS credentials

### Option 3: Development Installation
```bash
git clone <repository-url>
cd amazonq-private-ide-extension
npm install
npm run build
npm run package
```

## Configuration

### AWS Credentials Setup
The extension uses AWS credential provider chain. Configure credentials using one of these methods:

#### Option 1: AWS CLI
```bash
aws configure
```

#### Option 2: Environment Variables
```bash
export AWS_ACCESS_KEY_ID=your_access_key
export AWS_SECRET_ACCESS_KEY=your_secret_key
export AWS_DEFAULT_REGION=us-east-1
```

#### Option 3: IAM Roles
If running on AWS infrastructure, use IAM roles for automatic credential management.

### Extension Settings
Open your IDE settings and search for "Amazon Q":

- **AWS Region** - Choose your preferred AWS region (default: us-east-1)
- **Model ID** - Select the Bedrock model to use
- **Max Tokens** - Maximum response length (default: 2000)
- **Temperature** - Response creativity (0.0 = focused, 1.0 = creative)
- **Include Context** - Include file information in requests
- **Timeout** - Request timeout in milliseconds

## Usage Examples

### 1. Ask General Questions
1. Press `Ctrl+Shift+Q`
2. Type: "How do I implement serverless authentication with Cognito?"
3. Get comprehensive AWS guidance

### 2. Code Analysis
1. Select code in your editor
2. Right-click → "Explain This Code"
3. Get detailed analysis with AWS best practices

### 3. Interactive Chat
1. Press `Ctrl+Shift+C`
2. Start a conversation with Amazon Q
3. Get persistent chat history

### 4. Security Review
1. Select code
2. Right-click → "Security Review"
3. Get security recommendations and vulnerability assessment

## Supported AWS Services

Amazon Q Extension provides expert guidance on:

- **Compute**: EC2, Lambda, ECS, EKS, Fargate
- **Storage**: S3, EBS, EFS, Glacier
- **Database**: RDS, DynamoDB, ElastiCache, Redshift
- **Networking**: VPC, CloudFront, Route 53, API Gateway
- **Security**: IAM, KMS, Secrets Manager, WAF
- **Monitoring**: CloudWatch, X-Ray, CloudTrail
- **DevOps**: CodePipeline, CodeBuild, CodeDeploy
- **AI/ML**: Bedrock, SageMaker, Rekognition
- **And many more...**

## Requirements

- **AWS Account** with Bedrock access
- **AWS Credentials** properly configured
- **Internet Connection** for AWS API calls
- **IDE** that supports extensions (VS Code, Cursor, or compatible)

## Troubleshooting

### Common Issues

#### "AWS credentials not configured"
- Run `aws configure` to set up credentials
- Or set environment variables
- Or use IAM roles if on AWS infrastructure

#### "Access denied" error
- Ensure your AWS user has Bedrock permissions
- Check IAM policies for `bedrock:InvokeModel` permission
- Verify you're in a region where Bedrock is available

#### "Request throttled" error
- Bedrock has rate limits, wait a moment and try again
- Consider using a different model or reducing request frequency

#### Extension not responding
- Check the Output panel for error logs
- Verify AWS credentials are working: `aws sts get-caller-identity`
- Test Bedrock access: `aws bedrock list-foundation-models`

### Getting Help

1. Check the Output panel for detailed error messages
2. Verify AWS credentials and permissions
3. Test connection using the built-in test feature
4. Review AWS Bedrock documentation

## Development

### Building from Source
```bash
git clone <repository-url>
cd amazonq-private-ide-extension
npm install
npm run build
npm run package
```

### Project Structure
```
amazonq-private-ide-extension/
├── src/
│   └── extension.js          # Main extension logic
├── assets/                   # Icons and resources
├── dist/                     # Built extension
├── extension.json            # Extension manifest
├── package.json              # Dependencies
├── build.js                  # Build script
├── package.js                # Packaging script
└── README.md                 # Documentation
```

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly with different AWS services
5. Submit a pull request

## License

This extension is provided under the MIT License. See LICENSE file for details.

## Support

For issues and questions:
1. Check the troubleshooting section above
2. Review AWS Bedrock documentation
3. Verify your AWS setup and permissions
4. Open an issue on the repository

---

**Note**: This extension requires AWS Bedrock access. Ensure your AWS account has the necessary permissions and you're using a supported region.
