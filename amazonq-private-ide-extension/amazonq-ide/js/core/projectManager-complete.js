    getPythonMain() {
        return `import os
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({
        'message': 'Welcome to Amazon Q IDE Python API',
        'version': '1.0.0'
    })

@app.route('/api/health')
def health():
    return jsonify({
        'status': 'healthy',
        'timestamp': str(datetime.now())
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)`;
    }

    getLambdaFunction() {
        return `import json
import boto3
import os

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(os.environ.get('TABLE_NAME', 'MyTable'))

def lambda_handler(event, context):
    http_method = event.get('httpMethod')
    
    try:
        if http_method == 'GET':
            return handle_get(event)
        elif http_method == 'POST':
            return handle_post(event)
        elif http_method == 'PUT':
            return handle_put(event)
        elif http_method == 'DELETE':
            return handle_delete(event)
        else:
            return {
                'statusCode': 405,
                'body': json.dumps({'error': 'Method not allowed'})
            }
    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps({'error': str(e)})
        }

def handle_get(event):
    response = table.scan()
    return {
        'statusCode': 200,
        'body': json.dumps(response['Items'])
    }

def handle_post(event):
    body = json.loads(event['body'])
    table.put_item(Item=body)
    return {
        'statusCode': 201,
        'body': json.dumps({'message': 'Item created', 'data': body})
    }`;
    }

    getSAMTemplate(projectName) {
        return `AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31
Description: ${projectName} - AWS Lambda function

Globals:
  Function:
    Timeout: 30
    Runtime: python3.11
    Environment:
      Variables:
        TABLE_NAME: !Ref MyTable

Resources:
  MyFunction:
    Type: AWS::Serverless::Function
    Properties:
      CodeUri: .
      Handler: lambda_function.lambda_handler
      Events:
        ApiEvent:
          Type: Api
          Properties:
            Path: /{proxy+}
            Method: ANY
      Policies:
        - DynamoDBCrudPolicy:
            TableName: !Ref MyTable

  MyTable:
    Type: AWS::DynamoDB::Table
    Properties:
      BillingMode: PAY_PER_REQUEST
      AttributeDefinitions:
        - AttributeName: id
          AttributeType: S
      KeySchema:
        - AttributeName: id
          KeyType: HASH

Outputs:
  ApiUrl:
    Description: API Gateway endpoint URL
    Value: !Sub 'https://\${ServerlessRestApi}.execute-api.\${AWS::Region}.amazonaws.com/Prod/'`;
    }

    async cloneRepository(repoUrl) {
        try {
            console.log('Cloning repository:', repoUrl);
            
            const projectName = repoUrl.split('/').pop().replace('.git', '');
            
            this.currentProject = {
                name: projectName,
                path: `./projects/${projectName}`,
                source: 'git',
                repoUrl,
                cloned: new Date()
            };
            
            this.addToRecentProjects(this.currentProject);
            this.ide.showSuccess(`Repository cloned: ${projectName}`);
            
        } catch (error) {
            this.ide.showError(`Failed to clone repository: ${error.message}`);
        }
    }

    loadRecentProjects() {
        const stored = localStorage.getItem('amazonq-recent-projects');
        this.recentProjects = stored ? JSON.parse(stored) : [];
    }

    addToRecentProjects(project) {
        this.recentProjects = this.recentProjects.filter(p => p.path !== project.path);
        this.recentProjects.unshift(project);
        this.recentProjects = this.recentProjects.slice(0, 10);
        localStorage.setItem('amazonq-recent-projects', JSON.stringify(this.recentProjects));
    }

    getRecentProjects() {
        return this.recentProjects;
    }

    async openRecentProject(project) {
        await this.ide.fileManager.openFolder(project.path);
        this.currentProject = project;
        project.lastOpened = new Date();
        this.addToRecentProjects(project);
    }
}
