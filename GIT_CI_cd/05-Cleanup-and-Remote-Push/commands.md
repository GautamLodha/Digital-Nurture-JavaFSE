# HOL 5 Commands - Cleanup and Remote Push

Run these commands from the repository used in HOL 4.

## 1. Verify master is clean

```bash
git checkout master
git status
```

Expected result:

```text
nothing to commit, working tree clean
```

## 2. List available branches

```bash
git branch -a
```

The merged `GitWork` branch should already be deleted locally. If it still exists and was merged, delete it:

```bash
git branch -d GitWork
```

## 3. Pull latest remote changes

```bash
git pull origin master
```

If your remote default branch is `main`, use:

```bash
git pull origin main
```

## 4. Push pending HOL 4 changes

```bash
git push origin master
```

If your remote default branch is `main`, use:

```bash
git push origin main
```

## 5. Verify remote update

```bash
git log --oneline --graph --decorate --all
git status
```

Open the GitLab repository in the browser and confirm these commits are visible:

- `Resolve hello XML merge conflict`
- `Ignore merge backup files`