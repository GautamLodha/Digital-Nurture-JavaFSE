# HOL 4 Commands - Merge Conflict Resolution

Run these commands from the repository used in the earlier Git HOLs.

## 1. Verify master is clean

```bash
git checkout master
git status
```

## 2. Create branch and add `hello.xml`

```bash
git checkout -b GitWork
cat > hello.xml <<'EOF'
<message>
  <text>Hello from GitWork branch</text>
  <owner>Branch User</owner>
</message>
EOF
git add hello.xml
git commit -m "Add branch version of hello XML"
git status
```

## 3. Create a conflicting master version

```bash
git checkout master
cat > hello.xml <<'EOF'
<message>
  <text>Hello from master branch</text>
  <owner>Master User</owner>
</message>
EOF
git add hello.xml
git commit -m "Add master version of hello XML"
git log --oneline --graph --decorate --all
```

## 4. Compare branch and master

```bash
git diff master..GitWork -- hello.xml
git difftool master GitWork -- hello.xml
```

## 5. Merge and resolve conflict

```bash
git merge GitWork
```

Git will mark `hello.xml` as conflicted. Open the file or run a 3-way merge tool:

```bash
git mergetool
```

Use this resolved content:

```xml
<message>
  <text>Hello from master and GitWork branch</text>
  <owner>Resolved by merge</owner>
</message>
```

Then finish the merge:

```bash
git add hello.xml
git commit -m "Resolve hello XML merge conflict"
git status
```

## 6. Ignore merge backup files and delete branch

```bash
cat >> .gitignore <<'EOF'
*.orig
*.BACKUP.*
*.BASE.*
*.LOCAL.*
*.REMOTE.*
EOF
git add .gitignore
git commit -m "Ignore merge backup files"
git branch -a
git branch -d GitWork
git log --oneline --graph --decorate
```