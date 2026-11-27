#!/usr/bin/env bash
set -euo pipefail

WORKTREE_DIR=".gh-pages-worktree"

# Clean up any leftover worktree from a previous run
git worktree remove --force "$WORKTREE_DIR" 2>/dev/null || true
rm -rf "$WORKTREE_DIR"

# Create a detached worktree so dist/ can be committed cleanly to gh-pages
git worktree add --detach "$WORKTREE_DIR"

# Copy built files into the worktree
cp -r dist/* "$WORKTREE_DIR/"

# Prevent Jekyll processing on GitHub Pages
touch "$WORKTREE_DIR/.nojekyll"

# Commit and force-push to the remote gh-pages branch
git -C "$WORKTREE_DIR" add -A
git -C "$WORKTREE_DIR" commit -m "Deploy $(date -u +'%Y-%m-%d %H:%M:%S UTC')"
git -C "$WORKTREE_DIR" push origin HEAD:refs/heads/gh-pages --force

# Clean up the temporary worktree
git worktree remove --force "$WORKTREE_DIR"