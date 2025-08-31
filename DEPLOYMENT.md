# Deployment Guide

This guide covers how to deploy Outfit Canvas to various platforms.

## 🚀 GitHub Pages (Recommended)

The project is configured with GitHub Actions for automatic deployment to GitHub Pages.

### Setup
1. Push your code to GitHub
2. Go to your repository settings
3. Navigate to "Pages" in the sidebar
4. Set source to "GitHub Actions"
5. The app will automatically deploy on every push to `main`

### Custom Domain (Optional)
1. Add a `CNAME` file to the `public/` directory with your domain
2. Configure your DNS to point to GitHub Pages
3. Enable HTTPS in repository settings

## 🌐 Vercel

### One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/outfit-canvas)

### Manual Deploy
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## 📦 Netlify

### Drag & Drop Deploy
1. Run `npm run build`
2. Drag the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### Git Integration
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 🐳 Docker

### Build Image
```bash
docker build -t outfit-canvas .
```

### Run Container
```bash
docker run -p 3000:80 outfit-canvas
```

### Docker Compose
```yaml
version: '3.8'
services:
  outfit-canvas:
    build: .
    ports:
      - "3000:80"
```

## ☁️ AWS S3 + CloudFront

### Build and Upload
```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Environment Variables

For production deployments, you may want to set:

```bash
NODE_ENV=production
VITE_APP_VERSION=1.0.0
VITE_API_URL=https://your-api.com
```

## 📊 Analytics (Optional)

Add Google Analytics or other tracking:

1. Add tracking ID to environment variables
2. Install analytics package: `npm install @vercel/analytics`
3. Add to your main component

## 🔒 Security Headers

For production, consider adding security headers:

```javascript
// vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## 🚨 Troubleshooting

### Build Fails
- Check Node.js version (requires 16+)
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check for TypeScript errors: `npx tsc --noEmit`

### Deployment Issues
- Ensure build directory is `dist/`
- Check that all environment variables are set
- Verify build command is `npm run build`

### Performance Issues
- Enable gzip compression on your server
- Use a CDN for static assets
- Consider code splitting for large bundles

---

For more deployment options, check the [Vite deployment guide](https://vitejs.dev/guide/static-deploy.html).
