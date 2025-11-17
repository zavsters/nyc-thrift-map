# Deployment Guide

## GitHub Setup

1. Create a new repository on GitHub (don't initialize with README)

2. Run these commands to connect and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nyc-thrift-map.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Netlify Deployment

### Option 1: Deploy via Netlify UI (Recommended)

1. Go to [Netlify](https://www.netlify.com/) and sign up/login
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your `nyc-thrift-map` repository
4. Configure build settings:
   - **Build command**: (leave empty - no build needed)
   - **Publish directory**: `/` (root directory)
5. Click "Deploy site"
6. Your site will be live at a URL like `https://your-site-name.netlify.app`

### Option 2: Deploy via Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Deploy:
```bash
netlify deploy --prod
```

## Important Notes

- The Mapbox access token in `script.js` is currently public. For production, consider:
  - Using environment variables
  - Restricting the token to specific domains in Mapbox settings
  - Using Netlify environment variables

- To use environment variables in Netlify:
  1. Go to Site settings → Environment variables
  2. Add `MAPBOX_ACCESS_TOKEN` with your token
  3. Update `script.js` to use: `mapboxgl.accessToken = process.env.MAPBOX_ACCESS_TOKEN || 'your-default-token'`

## Custom Domain (Optional)

1. In Netlify dashboard, go to Domain settings
2. Click "Add custom domain"
3. Follow the instructions to configure your domain

