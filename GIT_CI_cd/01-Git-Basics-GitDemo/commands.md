# HOL 1 Commands - Git Basics and GitDemo

## 1. Verify Git installation

```bash
git --version
```

## 2. Configure user details

```bash
git config --global user.name "Gautam"
git config --global user.email "gautam@example.com"
git config --global --list
```

## 3. Configure Notepad++ as editor

If `notepad++` is not recognized, add the Notepad++ installation folder to the Windows PATH first.

```bash
notepad++
alias npp='notepad++ -multiInst -nosession'
git config --global core.editor "notepad++ -multiInst -nosession -noPlugin"
git config --global -e
git config --global --list
```

## 4. Create and initialize local repository

```bash
mkdir GitDemo
cd GitDemo
git init
ls -la
```

## 5. Create and verify `welcome.txt`

```bash
echo "Welcome to Git hands-on lab" > welcome.txt
ls
cat welcome.txt
git status
```

## 6. Track and commit the file

```bash
git add welcome.txt
git status
git commit
```

Use this multi-line commit message in the editor:

```text
Add welcome file

Created welcome.txt for the GitDemo hands-on repository.
```

## 7. Connect remote GitLab repository and synchronize

Replace the remote URL with your own GitLab `GitDemo` project URL.

```bash
git remote add origin https://gitlab.com/<username>/GitDemo.git
git pull origin master --allow-unrelated-histories
git push -u origin master
```

If your default branch is `main`, use `main` instead of `master`.