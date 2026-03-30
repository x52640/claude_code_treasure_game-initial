Deploy this project to GitHub Pages and return the live URL.

Follow these steps in order:

## 1. Check prerequisites

Check if the GitHub CLI is installed:
```bash
gh --version
```
If not installed, tell the user to install it: `brew install gh` (macOS), then stop.

Check if the user is authenticated:
```bash
gh auth status
```
If not logged in, tell the user to run `! gh auth login` in the prompt, then wait for confirmation before proceeding.

## 2. Get GitHub username

```bash
gh api user --jq '.login'
```

Save the username for later use.

## 3. Initialize git repo (if needed)

Check if this is already a git repo:
```bash
git rev-parse --is-inside-work-tree 2>/dev/null
```

If not a git repo, initialize it:
```bash
git init
git add .
git commit -m "Initial commit"
```

## 4. Determine repo name

Use the current directory name as the repo name (slugified, lowercase, hyphens). Read it with:
```bash
basename "$(pwd)"
```

## 5. Create or link GitHub remote

Check if a remote already exists:
```bash
git remote get-url origin 2>/dev/null
```

If no remote, create a new GitHub repo and link it:
```bash
gh repo create <repo-name> --public --source=. --remote=origin --push
```

If a remote already exists, just push:
```bash
git push -u origin main 2>/dev/null || git push -u origin master 2>/dev/null
```

## 6. Set the base URL in vite.config

GitHub Pages serves from `https://<username>.github.io/<repo-name>/`, so Vite needs the correct `base`.

Read `vite.config.ts` (or `vite.config.js`). If it does NOT already have a `base` field pointing to the repo, add `base: '/<repo-name>/'` inside `defineConfig({...})`.

Example — add base after the `plugins` line:
```ts
base: '/my-repo-name/',
```

## 7. Build the project

```bash
npm run build
```

If the build fails, report the error and stop.

## 8. Deploy to GitHub Pages using gh-pages

Check if `gh-pages` is available:
```bash
npx gh-pages --version 2>/dev/null
```

Deploy the `build/` output directory (check `vite.config` for the actual `outDir`):
```bash
npx gh-pages -d build
```

This pushes to the `gh-pages` branch. GitHub will automatically serve it.

## 9. Enable GitHub Pages (if first deploy)

Ensure GitHub Pages is set to deploy from the `gh-pages` branch:
```bash
gh api repos/<username>/<repo-name>/pages \
  --method POST \
  -f source[branch]=gh-pages \
  -f source[path]=/ 2>/dev/null || true
```

Wait ~10 seconds for GitHub Pages to activate:
```bash
sleep 10
```

## 10. Return the URL

The GitHub Pages URL is:
```
https://<username>.github.io/<repo-name>/
```

Report back to the user with:
- The live GitHub Pages URL
- Whether this was a new repo or an existing one
- A reminder that it may take 1-2 minutes for GitHub Pages to fully propagate on first deploy
