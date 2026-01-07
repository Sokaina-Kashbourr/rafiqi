#!/bin/bash

# Git Commit Script for Rafiq Platform
# This script helps commit features separately

echo "🚀 Rafiq Platform - Feature Commits"
echo "===================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to commit with message
commit_feature() {
    local files=$1
    local message=$2
    echo -e "${BLUE}Committing: ${message}${NC}"
    git add $files
    git commit -m "$message"
    echo -e "${GREEN}✅ Committed!${NC}\n"
}

# 1. NotFound Page Feature
echo "📄 Step 1: NotFound Page Feature"
commit_feature \
    "apps/frontend/src/pages/NotFound.tsx apps/frontend/src/App.tsx apps/frontend/src/components/common/NotFoundAnimation.tsx apps/frontend/src/components/common/UnauthorizedAnimation.tsx" \
    "feat: Add reusable NotFound page component with Lottie animations"

# 2. Quiz Error Handling
echo "📄 Step 2: Quiz Error Handling"
commit_feature \
    "apps/frontend/src/pages/student/QuizView.tsx" \
    "feat: Use NotFound page for quiz errors (404/403/submitted)"

# 3. Chapter/Subject Error Handling
echo "📄 Step 3: Chapter/Subject Error Handling"
commit_feature \
    "apps/frontend/src/pages/student/ChapterDetail.tsx apps/frontend/src/pages/student/SubjectDetail.tsx" \
    "feat: Use NotFound page for chapter/subject errors"

# 4. Navigation Improvements
echo "📄 Step 4: Navigation Improvements"
commit_feature \
    "apps/frontend/src/pages/student/Quizzes.tsx apps/frontend/src/pages/student/Dashboard.tsx" \
    "feat: Add 'View all' button navigation to quizzes results section"

# 5. Quiz Results Enhancement
echo "📄 Step 5: Quiz Results Enhancement"
commit_feature \
    "apps/frontend/src/components/quizzes/QuizResults.tsx" \
    "feat: Add celebration Lottie animation for passing quiz results"

# 6. Code Cleanup
echo "📄 Step 6: Code Cleanup"
commit_feature \
    "apps/frontend/src/hooks/useToast.ts" \
    "chore: Clean up code - remove console.log statements"

echo -e "${GREEN}✨ All features committed!${NC}"
echo ""
echo "To push all commits:"
echo "  git push origin main"
echo ""

