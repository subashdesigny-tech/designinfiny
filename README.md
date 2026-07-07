# Design Infiny Website

A premium Brand + Product Design Studio website.

## Deployment to Vercel

This project is configured for optimal hosting on Vercel, including clean URLs (e.g., `/dna` instead of `/dna/index.html`) and automatic browser caching for static assets.

### How to Deploy

#### Method A: Using GitHub (Recommended)

1. Create a new repository on **GitHub** (e.g., `designinfiny`).
2. Run the following commands in your terminal to link and push your project to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [Vercel](https://vercel.com/) and log in.
4. Click **Add New...** -> **Project**.
5. Import your GitHub repository.
6. Click **Deploy**. Vercel will automatically detect that it is a static website and deploy it in seconds. Any subsequent pushes to GitHub will trigger automatic updates.

#### Method B: Deploying via Vercel CLI (If Node.js/NPM is installed)

If you have Node.js and NPM installed, you can deploy directly from your command line:
1. Open your terminal in this directory.
2. Run the following command:
   ```bash
   npm i -g vercel
   ```
3. Run `vercel` to deploy:
   ```bash
   vercel
   ```
4. Follow the terminal prompts to log in and deploy.
