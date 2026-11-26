# Cloudflare Pages + GitHub auto-deploy (one-time setup)

1. Push this repo to GitHub (branch `main`).
2. Cloudflare dashboard -> Workers & Pages -> the `ztwear` project must be a Git-connected project.
   Direct Upload projects cannot be switched to Git, so create a new Pages project "Connect to Git"
   (same name is only possible after deleting the old one, otherwise pick another name and keep the old URL until DNS/links move).
3. Build settings: framework preset None, build command `npm run build`, output directory `dist`, env var NODE_VERSION=20.
4. Every commit to `main` then redeploys automatically.
