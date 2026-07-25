# HOL 2 Commands - Git Ignore

Run these commands inside the Git working directory used for the assignment.

## 1. Create unwanted log files and folders

```bash
touch application.log
touch debug.log
mkdir log
echo "temporary runtime log" > log/runtime.log
```

## 2. Add ignore rules

```bash
cat > .gitignore <<'EOF'
*.log
log/
**/log/
EOF
```

## 3. Verify ignored files are hidden from normal status

```bash
git status
```

`application.log`, `debug.log`, and `log/runtime.log` should not appear.

## 4. Verify ignored files explicitly

```bash
git status --ignored
```

The ignored files should appear under the ignored section.

## 5. Commit `.gitignore`

```bash
git add .gitignore
git commit -m "Add log ignore rules"
```