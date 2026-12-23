// scripts/deploy.mjs
//
// Builds the site and publishes it: the contents of dist/ go to the root of the
// `main` branch, which itcpa-us.com is served from.
//
// Usage: npm run deploy
//        npm run deploy -- "release v2.2.0"      (custom commit message)
//
// `main` is checked out in a temporary folder, not here, so your current branch
// and any unsaved work stay exactly as they are.

import { execFileSync, execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const BRANCH = 'main';
const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');

const git = (cwd, ...args) => execFileSync('git', args, { cwd, stdio: 'inherit' });
const ask = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

function deploy() {
	const source = `${ask(ROOT, 'branch', '--show-current')}@${ask(ROOT, 'rev-parse', '--short', 'HEAD')}`;
	const message = process.argv[2] || `Deploy ${source}`;
	if (ask(ROOT, 'status', '--porcelain')) {
		console.warn('[deploy] Note: you have uncommitted changes. They will go live, but are not saved in git yet.');
	}

	console.log('[deploy] Building...');
	execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
	// The build's last step fills index.html with the page text; without it, don't publish
	if (!existsSync(path.join(DIST, 'index.html'))) throw new Error('dist/index.html is missing after the build.');

	const site = mkdtempSync(path.join(tmpdir(), 'itcpa-deploy-'));
	try {
		console.log(`[deploy] Checking out ${BRANCH}...`);
		git(ROOT, 'fetch', 'origin', BRANCH);
		git(ROOT, 'worktree', 'add', site, BRANCH);
		git(site, 'merge', '--ff-only', `origin/${BRANCH}`);

		// File names in assets/ change with every build, so clear out the old ones.
		// Everything else on main that isn't in dist/ (CNAME, LICENSE...) is kept.
		rmSync(path.join(site, 'assets'), { recursive: true, force: true });
		cpSync(DIST, site, { recursive: true });

		git(site, 'add', '-A');
		if (ask(site, 'status', '--porcelain')) git(site, 'commit', '-m', message);
		else console.log('[deploy] The build is identical to what is already on main.');

		// Always push: an earlier run may have committed but failed to push
		git(site, 'push', 'origin', BRANCH);
	} finally {
		git(ROOT, 'worktree', 'remove', '--force', site);
	}
	console.log('[deploy] Done. The live site usually updates within a few minutes.');
}

try {
	deploy();
} catch (err) {
	console.error(`\n[deploy] Stopped: ${err.message}`);
	process.exit(1);
}
