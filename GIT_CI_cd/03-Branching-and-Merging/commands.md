# HOL 3 Commands - Branching and Merging

Run these commands from the existing Git repository created in HOL 1.

## Branching

```bash
git checkout master
git status
git branch GitNewBranch
git branch -a
git checkout GitNewBranch
mkdir branch-work
echo "This file represents work completed on GitNewBranch." > branch-work/feature-notes.txt
git add branch-work/feature-notes.txt
git commit -m "Add work on GitNewBranch"
git status
```

## Compare branch with master

```bash
git checkout master
git diff master..GitNewBranch
git difftool master GitNewBranch
```

If P4Merge is configured as the Git difftool, the second command opens the visual comparison.

## Merge and observe graph

```bash
git merge GitNewBranch
git log --oneline --graph --decorate
git branch -d GitNewBranch
git status
```