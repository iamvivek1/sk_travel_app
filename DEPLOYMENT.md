# Deployment Guide for SKTravel

This guide covers different deployment options for the SKTravel bus booking platform.

## 🚀 Quick Deploy Options

### 1. Vercel (Recommended)
Vercel provides the easiest deployment for Next.js applications.

**Steps:**
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy with zero configuration

**Custom Domain:**
```bash
# Add custom domain in Vercel dashboard
# Configure DNS records as instructed
```

### 2. Netlify
Great alternative with similar ease of use.

**Steps:**
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `out`

### 3. Railway
Simple deployment with database support.

**Steps:**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## 🔧 Manual Deployment

### Prerequisites
- Node.js 18+
- PM2 (for production)
- Nginx (optional, for reverse proxy)

### Build and Start
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start the application
npm start

# Or use PM2 for production
npm install -g pm2
pm2 start npm --name "sktravel" -- start
```

### Environment Variables
Create a `.env.local` file:
```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=https://your-api-url.com
DATABASE_URL=your-database-connection-string
```

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Docker Commands
```bash
# Build image
docker build -t sktravel .

# Run container
docker run -p 3000:3000 sktravel
```

### Docker Compose
```yaml
version: '3.8'
services:
  sktravel:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

## ☁️ Cloud Platform Deployment

### AWS (Amazon Web Services)

**Using AWS Amplify:**
1. Connect GitHub repository
2. Configure build settings
3. Deploy automatically on push

**Using EC2:**
1. Launch EC2 instance
2. Install Node.js and dependencies
3. Clone repository and build
4. Use PM2 for process management
5. Configure Nginx as reverse proxy

### Google Cloud Platform

**Using Cloud Run:**
```bash
# Build and deploy
gcloud run deploy sktravel \
  --source . \
  --platform managed \
  --region us-central1
```

### Microsoft Azure

**Using Azure Static Web Apps:**
1. Connect GitHub repository
2. Configure build workflow
3. Deploy automatically

## 🔒 Security Considerations

### Environment Variables
- Never commit sensitive data
- Use platform-specific secret management
- Rotate API keys regularly

### HTTPS
- Always use HTTPS in production
- Configure SSL certificates
- Enable HSTS headers

### Content Security Policy
Add to `next.config.js`:
```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval';"
          }
        ]
      }
    ]
  }
}
```

## 📊 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer
```

### Caching Strategy
- Enable static file caching
- Configure CDN for assets
- Use Redis for session storage

### Monitoring
- Set up error tracking (Sentry)
- Configure performance monitoring
- Enable logging and analytics

## 🔄 CI/CD Pipeline

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 🚨 Troubleshooting

### Common Issues

**Build Failures:**
- Check Node.js version compatibility
- Verify all dependencies are installed
- Review build logs for specific errors

**Runtime Errors:**
- Check environment variables
- Verify API endpoints are accessible
- Review server logs

**Performance Issues:**
- Optimize images and assets
- Enable compression
- Use CDN for static files

### Health Checks
```bash
# Check if application is running
curl http://localhost:3000/api/health

# Monitor logs
pm2 logs sktravel

# Check system resources
htop
```

## 📞 Support

For deployment issues:
1. Check the troubleshooting section
2. Review platform-specific documentation
3. Create an issue on GitHub
4. Contact the development team

---

**Happy Deploying! 🚀**