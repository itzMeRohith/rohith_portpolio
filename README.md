# Rohith K Portfolio Website

Open `index.html` locally, or deploy this folder to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any standard web server.

No build step is required.

## Deploy to CapRover

Create a web app in CapRover and set its **Container HTTP Port** to `80`.
From the project root, create a deployment archive with the site and its configuration.

```sh
tar -cf deploy.tar captain-definition Dockerfile index.html styles.css script.js Rohith_K_Resume.pdf assets
```

Upload `deploy.tar` from the app's **Deployment** tab. [CapRover deployment guide](https://caprover.com/docs/guides/static-react)
