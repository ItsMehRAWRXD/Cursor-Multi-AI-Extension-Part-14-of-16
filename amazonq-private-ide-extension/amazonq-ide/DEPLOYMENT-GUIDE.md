# Amazon Q IDE - Production Deployment Guide

## Prerequisites


- Node.js 18+

- AWS Account with appropriate permissions

- Docker (for containerized deployment)

- Git

## Quick Start (Local Development)

```bash

# 1. Install dependencies

npm install

# 2. Configure environment

cp .env.example .env

# Edit .env with your credentials

# 3. Start server

node server/basic-server.js

# 4. Open browser

http://localhost:3000

```

## AWS Setup

### 1. Create AWS Resources

```bash

# S3 Bucket

aws s3 mb s3://amazonq-ide-storage

# DynamoDB Table

aws dynamodb create-table \
  --table-name amazonq-ide-data \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST

# SNS Topic

aws sns create-topic --name amazonq-alerts

# CloudWatch Log Group

aws logs create-log-group --log-group-name /amazonq-ide/application

```

### 2. Enable Bedrock


1. Go to AWS Console > Bedrock

2. Request access to Claude 3 Sonnet

3. Wait for approval

### 3. IAM Permissions

Create policy with these permissions:

```

{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": [
      "s3:*",
      "dynamodb:*",
      "lambda:*",
      "ec2:Describe*",
      "ec2:Start*",
      "ec2:Stop*",
      "cloudformation:*",
      "bedrock:InvokeModel",
      "cloudwatch:*",
      "logs:*",
      "sns:Publish",
      "ce:GetCostAndUsage"
    ],
    "Resource": "*"
  }]
}

```

## Docker Deployment

```bash

# Build image

docker build -t amazonq-ide .

# Run container

docker run -d \
  -p 3000:3000 \
  --env-file .env \
  --name amazonq-ide \
  amazonq-ide

# View logs

docker logs -f amazonq-ide

```

## AWS ECS Deployment

```bash

# Deploy stack

aws cloudformation create-stack \
  --stack-name amazonq-ide \
  --template-body file://deployment/aws-ecs.yml \
  --parameters \
    ParameterKey=VpcId,ParameterValue=vpc-xxx \
    ParameterKey=SubnetIds,ParameterValue=subnet-xxx \
    ParameterKey=ImageUri,ParameterValue=xxx.dkr.ecr.region.amazonaws.com/amazonq-ide:latest \
  --capabilities CAPABILITY_IAM

# Get load balancer URL

aws cloudformation describe-stacks \
  --stack-name amazonq-ide \
  --query 'Stacks[0].Outputs[?OutputKey==`LoadBalancerDNS`].OutputValue' \
  --output text

```

## Electron Desktop App

```bash

# Install dependencies

npm install

# Run development

npm start

# Build installer

npm run build

# Installer location

dist/Amazon Q IDE Setup 1.0.0.exe

```

## Cloud Storage Setup

### Dropbox

1. Create app at https://www.dropbox.com/developers/apps

2. Get access token

3. Add to .env: `DROPBOX_ACCESS_TOKEN=your_token`

### Google Drive

1. Create project at https://console.cloud.google.com

2. Enable Drive API

3. Create OAuth credentials

4. Add to .env

## Monitoring Setup

### CloudWatch Dashboard

```

aws cloudwatch put-dashboard \
  --dashboard-name amazonq-ide \
  --dashboard-body file://deployment/dashboard.json

```

### Alerts

```

aws cloudwatch put-metric-alarm \
  --alarm-name amazonq-ide-high-error-rate \
  --alarm-description "Alert when error rate exceeds 5%" \
  --metric-name ErrorRate \
  --namespace AmazonQIDE \
  --statistic Average \
  --period 300 \
  --threshold 5 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2 \
  --alarm-actions arn:aws:sns:region:account:amazonq-alerts

```

## CI/CD Pipeline

GitHub Actions workflow is configured at `.github/workflows/deploy.yml`

Required secrets:

- AWS_ACCESS_KEY_ID

- AWS_SECRET_ACCESS_KEY

## Health Checks

```bash

# Server health

curl http://localhost:3000/api/health

# Metrics

curl http://localhost:3000/api/metrics

# Logs

curl http://localhost:3000/api/logs

```

## Scaling Configuration

### Auto-scaling (ECS)

- Min instances: 2

- Max instances: 10

- Scale up: CPU > 70%

- Scale down: CPU < 30%

### Load Balancer

- Health check: /api/health

- Interval: 30s

- Timeout: 5s

## Security Checklist


- [ ] AWS credentials configured

- [ ] IAM roles with least privilege

- [ ] S3 bucket encryption enabled

- [ ] HTTPS/TLS configured

- [ ] Security groups restricted

- [ ] CloudTrail enabled

- [ ] Secrets in AWS Secrets Manager

- [ ] Regular security updates

## Cost Optimization

### Estimated Monthly Costs

- ECS Fargate (2 tasks): ~$30

- S3 storage: ~$5

- DynamoDB: ~$5

- CloudWatch: Free tier

- Bedrock: Pay per use (~$0.003/1K tokens)

- **Total Base: ~$40/month**

### Cost Reduction Tips

- Use Fargate Spot for non-production

- Enable S3 lifecycle policies

- Use DynamoDB on-demand billing

- Set CloudWatch log retention to 7 days

## Troubleshooting

### Server won't start

```bash

# Check logs

docker logs amazonq-ide

# Verify environment

node -e "console.log(process.env.AWS_REGION)"

```

### AWS connection fails

```bash

# Test credentials

aws sts get-caller-identity

# Check region

echo $AWS_REGION

```

### Bedrock access denied

- Verify model access in AWS Console

- Check IAM permissions

- Confirm region supports Bedrock

## Support


- Documentation: See README.md

- Issues: GitHub Issues

- AWS Support: AWS Console

## Production Checklist


- [ ] Environment variables configured

- [ ] AWS resources created

- [ ] IAM permissions set

- [ ] Bedrock access enabled

- [ ] Docker image built

- [ ] ECS stack deployed

- [ ] Load balancer configured

- [ ] Auto-scaling enabled

- [ ] Monitoring configured

- [ ] Alerts set up

- [ ] Backups configured

- [ ] Security hardened

- [ ] SSL/TLS enabled

- [ ] DNS configured

## Next Steps


1. Deploy to staging environment

2. Run integration tests

3. Load testing

4. Security audit

5. Deploy to production

6. Monitor metrics

7. Set up backups

8. Configure CDN (optional)

---

**Amazon Q IDE is now production-ready with real AWS integrations**
