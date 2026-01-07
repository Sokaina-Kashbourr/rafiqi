# Git Workflow Guide: Committing Features Separately

## Overview
Yes! You can absolutely commit parts of the system separately, then push all commits together. This is a best practice for maintaining a clean git history.

## Recommended Workflow

### Option 1: Multiple Commits, Single Push (Recommended)

```bash
# 1. Stage and commit features separately
git add apps/frontend/src/pages/NotFound.tsx apps/frontend/src/App.tsx
git commit -m "feat: Add full-page 404 NotFound component with Lottie animation"

git add apps/frontend/src/pages/student/QuizView.tsx
git commit -m "feat: Use NotFound page for quiz errors (404/403)"

git add apps/frontend/src/pages/student/ChapterDetail.tsx apps/frontend/src/pages/student/SubjectDetail.tsx
git commit -m "feat: Use NotFound page for chapter/subject errors"

git add apps/frontend/src/pages/student/Quizzes.tsx apps/frontend/src/pages/student/Dashboard.tsx
git commit -m "feat: Add 'View all' navigation to quizzes results section"

git add apps/frontend/src/components/quizzes/QuizResults.tsx
git commit -m "feat: Add celebration Lottie animation for quiz results"

git add apps/frontend/src/hooks/useToast.ts apps/frontend/src/pages/student/ChapterDetail.tsx
git commit -m "chore: Clean up code - remove console.log and TODO comments"

# 2. Push all commits at once
git push origin main
```

### Option 2: Feature Branches (For Larger Features)

```bash
# Create a feature branch
git checkout -b feature/not-found-page

# Make your changes and commit
git add apps/frontend/src/pages/NotFound.tsx
git commit -m "feat: Add NotFound page component"

git add apps/frontend/src/App.tsx
git commit -m "feat: Integrate NotFound page in routing"

# Push the branch
git push origin feature/not-found-page

# Later, merge to main
git checkout main
git merge feature/not-found-page
git push origin main
```

## Commit Message Convention

Use conventional commit messages:

- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Maintenance/cleanup
- `refactor:` - Code refactoring
- `style:` - Formatting/styling
- `docs:` - Documentation
- `perf:` - Performance improvement

### Examples:

```bash
git commit -m "feat: Add NotFound page with Lottie animations"
git commit -m "fix: Quiz timer not resetting on page refresh"
git commit -m "chore: Remove console.log statements"
git commit -m "refactor: Extract result processing logic to utility"
```

## Suggested Commit Groups for Current Work

### Group 1: NotFound Page Feature
```bash
git add apps/frontend/src/pages/NotFound.tsx apps/frontend/src/App.tsx
git commit -m "feat: Add reusable NotFound page component with Lottie animations"
```

### Group 2: Quiz Error Handling
```bash
git add apps/frontend/src/pages/student/QuizView.tsx
git commit -m "feat: Use NotFound page for quiz errors (404/403/submitted)"
```

### Group 3: Chapter/Subject Error Handling
```bash
git add apps/frontend/src/pages/student/ChapterDetail.tsx apps/frontend/src/pages/student/SubjectDetail.tsx
git commit -m "feat: Use NotFound page for chapter/subject errors"
```

### Group 4: Navigation Improvements
```bash
git add apps/frontend/src/pages/student/Quizzes.tsx apps/frontend/src/pages/student/Dashboard.tsx
git commit -m "feat: Add 'View all' button navigation to quizzes results section"
```

### Group 5: Quiz Results Enhancement
```bash
git add apps/frontend/src/components/quizzes/QuizResults.tsx
git commit -m "feat: Add celebration Lottie animation for passing quiz results"
```

### Group 6: Code Cleanup
```bash
git add apps/frontend/src/hooks/useToast.ts apps/frontend/src/pages/student/ChapterDetail.tsx
git commit -m "chore: Clean up code - remove console.log and completed TODOs"
```

## Quick Commands Reference

```bash
# Check what files have changed
git status

# See detailed changes
git diff

# Stage specific files
git add path/to/file1.tsx path/to/file2.tsx

# Stage all changes in a directory
git add apps/frontend/src/pages/student/

# Commit with message
git commit -m "Your commit message"

# See commit history
git log --oneline

# Push all commits
git push origin main

# Push specific branch
git push origin feature-branch-name
```

## Best Practices

1. **One logical change per commit** - Each commit should represent one complete feature/fix
2. **Descriptive commit messages** - Explain WHAT and WHY, not HOW
3. **Test before committing** - Make sure your changes work
4. **Review before pushing** - Use `git log` to review your commits
5. **Push related commits together** - Group related features in the same push

## Example: Complete Workflow

```bash
# 1. Check current status
git status

# 2. Stage and commit feature 1
git add apps/frontend/src/pages/NotFound.tsx
git commit -m "feat: Add NotFound page component"

# 3. Stage and commit feature 2
git add apps/frontend/src/pages/student/QuizView.tsx
git commit -m "feat: Integrate NotFound page in QuizView"

# 4. Stage and commit cleanup
git add apps/frontend/src/hooks/useToast.ts
git commit -m "chore: Remove console.log from useToast"

# 5. Review your commits
git log --oneline -3

# 6. Push all commits at once
git push origin main
```

## Undoing Commits (If Needed)

```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Amend last commit message
git commit --amend -m "New message"
```

