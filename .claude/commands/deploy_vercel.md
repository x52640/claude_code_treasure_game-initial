Deploy this project to Vercel and return the live URL.

Follow these steps in order:

1. Check if the Vercel CLI is installed by running `vercel --version`. If not installed, run `npm install -g vercel` first.

2. Check if the user is already logged in by running `vercel whoami`. If not logged in, tell the user to run `! vercel login` in the prompt to authenticate interactively, then wait for confirmation before proceeding.

3. Run `npm run build` to make sure the project builds successfully. If the build fails, report the error and stop.

4. Deploy to Vercel by running:
   ```
   vercel --prod --yes
   ```
   - Use `--yes` to accept all default prompts non-interactively.
   - If this is the first deploy, Vercel will auto-detect the Vite framework. Accept defaults for project name and output directory (`build/` or `dist/` — check `vite.config.ts` for the actual `outDir`).

5. Parse the command output to extract the production URL (the line starting with `Production:` or the final URL printed at the end).

6. Report back to the user with:
   - The production URL
   - Whether this was a new project or an update to an existing deployment
