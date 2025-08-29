# Deployment Guide

This project can be deployed as two separate applications:

## 1. Website Deployment (Netlify)

### Build the website:
```bash
npm run build:website
```
This creates a `dist-website` folder with the main website.

### Deploy to Netlify:
1. Create a new site on Netlify
2. Connect your GitHub repository
3. Set build command: `npm run build:website`
4. Set publish directory: `dist-website`
5. Copy the contents of `netlify-website.toml` to `netlify.toml` in your repo root
6. Deploy!

Alternative manual deployment:
1. Run `npm run build:website`
2. Upload the `dist-website` folder to Netlify manually

## 2. Admin Dashboard Deployment

### Build the admin dashboard:
```bash
npm run build:admin
```
This creates a `dist-admin` folder with the admin dashboard.

### Deploy to Netlify (separate site):
1. Create another new site on Netlify for the admin dashboard
2. Set build command: `npm run build:admin`
3. Set publish directory: `dist-admin`
4. Copy the contents of `netlify-admin.toml` to `netlify.toml`
5. Deploy!

Alternative manual deployment:
1. Run `npm run build:admin`
2. Upload the `dist-admin` folder to your hosting provider

## Development

### Run website locally:
```bash
npm run dev:website
```
Runs on http://localhost:5173

### Run admin dashboard locally:
```bash
npm run dev:admin
```
Runs on http://localhost:3001

### Run both builds:
```bash
npm run build
```
This builds both website and admin dashboard.

## Important Notes

- The website will be accessible at your main domain (e.g., aiartrevolutions.com)
- The admin dashboard should be deployed to a subdomain (e.g., admin.aiartrevolutions.com) or separate domain
- Make sure to update any API endpoints or environment variables for production
- Both apps are configured with proper SPA routing for React Router

## File Structure

- `src/main-website.tsx` - Entry point for the main website
- `src/main-admin.tsx` - Entry point for the admin dashboard
- `index-website.html` - HTML template for website
- `index-admin.html` - HTML template for admin dashboard
- `vite.config.website.ts` - Vite config for website build
- `vite.config.admin.ts` - Vite config for admin build
- `dist-website/` - Built website files
- `dist-admin/` - Built admin dashboard files
