# Deployment Guide

This project is fully configured for seamless production deployment to modern hosting platforms like **Vercel** or **Netlify**.

## Pre-requisites
1. A GitHub, GitLab, or Bitbucket account to host your code.
2. Ensure you have committed all your latest changes.
3. Push your repository to your remote Git hosting provider.

## Option 1: Deploying to Vercel (Recommended)
Vercel is the creator of Next.js and has excellent out-of-the-box support for Vite + React applications. The project includes a `vercel.json` file which defines the exact routing and caching headers needed.

1. Go to [Vercel](https://vercel.com/) and sign up / log in.
2. Click **Add New** > **Project** and connect your Git repository.
3. Vercel will auto-detect the Vite framework.
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Vercel will build your 3D application and provide you with a live URL.

## Option 2: Deploying to Netlify
The project includes a `netlify.toml` file to automatically configure build settings, SPA routing fallbacks, and aggressive caching for static assets.

1. Go to [Netlify](https://www.netlify.com/) and sign up / log in.
2. Click **Add new site** > **Import an existing project**.
3. Connect your Git provider and select your repository.
4. Netlify will automatically read the `netlify.toml` file and set the build settings.
5. Click **Deploy site**.

## Build Optimizations Applied
The `vite.config.js` has been specially tuned for this 3D application:
- **Chunk Splitting**: Heavy `Three.js` and `React-Three-Fiber` libraries are split into separate chunks. This enables aggressive caching by the browser and prevents the entire app from having to be re-downloaded if you just update some text.
- **Console Stripping**: All `console.log` and `debugger` statements are stripped out during the build process to cleanly protect the production environment.
- **Targeting**: Transpilation targets modern browsers (`esnext`) natively supporting WebGL 2.0 to push maximum 3D performance.

## Environment Variables
This application is fully client-side and currently does **not** strictly require any `.env` secrets.
If you later choose to implement a backend (like a contact form endpoint), you can add `VITE_API_URL` environment variables in your Vercel or Netlify dashboard.
