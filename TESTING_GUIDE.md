# Quiz System Testing Guide

This guide will help you test the complete quiz functionality end-to-end.

## Prerequisites

1. **Backend Setup**
   - Laravel backend running on `http://localhost:8000`
   - Database migrated with questions, chapters, subjects
   - At least one student user registered
   - Some questions added to chapters

2. **Frontend Setup**
   - Frontend running on `http://localhost:5173` (or your Vite dev server port)
   - All dependencies installed (`npm install`)

## Step-by-Step Testing Instructions

### 1. Start Both Servers

**Terminal 1 - Backend:**
```bash
cd apps/backend
php artisan serve
```

**Terminal 2 - Frontend:**
```bash
cd apps/frontend
npm run dev
```

### 2. Prepare Test Data

Make sure you have:
- ✅ At least 1 student account (register one if needed)
- ✅ At least 1 subject with chapters
- ✅ At least 10-15 questions in those chapters (mix of medium and hard)
- ✅ Questions should have different levels (medium/hard)

### 3. Test Quiz Creation

1. **Login as Student**
   - Go to `http://localhost:5173/login`
   - Login with your student credentials

2. **Navigate to Quiz Create**
   - Option 1: Navigate to `/student/quizzes/create` directly
   - Option 2: Find a link/button to "Create Quiz" in your UI (if exists)

3. **Fill Quiz Form**
   - Select one or more chapters (checkboxes)
   - Set number of questions (10-50 range slider)
   - Choose difficulty level (Medium or Hard)
   - Click "Generate Quiz"

4. **Expected Result:**
   - Should redirect to quiz view page (`/student/quizzes/{id}`)
   - Questions should be displayed
   - Timer should start (60 minutes)

### 4. Test Quiz Taking

1. **Answer Questions**
   - Select answers for questions
   - Use Previous/Next buttons to navigate
   - Check that question numbers in the mini-map turn green when answered
   - Progress bar should update

2. **Test Timer**
   - Timer should display time remaining
   - Should show warning when less than 5 minutes remain (red background)
   - Timer should update every second

3. **Test Navigation**
   - Click question numbers in mini-map to jump to questions
   - Use Previous/Next buttons
   - Verify answers are saved when navigating

4. **Test Submit**
   - Click "Submit Quiz" button
   - Confirm dialog should appear if questions unanswered
   - After submit, should redirect to results page

### 5. Test Results View

1. **Results Summary**
   - Should show score percentage
   - Should show correct/incorrect counts
   - Should show performance message based on score

2. **Question Review**
   - Should display all questions
   - Correct answers should be highlighted in green
   - Incorrect answers should be highlighted in red
   - Should show correct answer for wrong questions
   - Can navigate through questions in review mode

### 6. Test Edge Cases

#### Test 1: Not Enough Questions
- Try creating quiz with chapters that have fewer questions than requested
- Should show error message

#### Test 2: Timer Expiration
- Start quiz and wait (or manually set timer to expire)
- Quiz should auto-submit when timer reaches 0

#### Test 3: Submit Without Answering All
- Start quiz
- Answer only some questions
- Click submit
- Should show confirmation dialog
- Submit should work and mark unanswered as incorrect

#### Test 4: Navigation Back
- Start quiz
- Navigate back in browser
- Answers should still be in session storage

## API Testing with Postman/cURL

### 1. Create Quiz (POST /api/student/quizzes)

**Request:**
```bash
POST http://localhost:8000/api/student/quizzes
Authorization: Bearer {your_token}
Content-Type: application/json

{
  "chapters": [1, 2],
  "numOfQuestions": 15,
  "level": "medium"
}
```

**Expected Response:**
```json
{
  "message": "Quiz generated successfully",
  "quiz_id": 1,
  "requested": 15,
  "count": 15,
  "questions": [...]
}
```

### 2. Submit Quiz (POST /api/student/quizzes/{id}/submit)

**Request:**
```bash
POST http://localhost:8000/api/student/quizzes/1/submit
Authorization: Bearer {your_token}
Content-Type: application/json

{
  "answers": [
    {
      "question_id": 1,
      "answer": "Option A"
    },
    {
      "question_id": 2,
      "answer": "Option B"
    }
  ]
}
```

**Expected Response:**
```json
{
  "id": 1,
  "quiz_id": 1,
  "student_id": 1,
  "score": 2,
  "resultDetails": [...]
}
```

### 3. Get Results (GET /api/student/results/{id})

**Request:**
```bash
GET http://localhost:8000/api/student/results/1
Authorization: Bearer {your_token}
```

**Expected Response:**
```json
{
  "id": 1,
  "quiz_id": 1,
  "student_id": 1,
  "score": 2,
  "total_questions": 15,
  "correct_answers": 2,
  "resultDetails": [...]
}
```

## Browser Console Testing

Open browser DevTools (F12) and check:

1. **Network Tab**
   - Verify API calls are made correctly
   - Check request/response payloads
   - Verify authentication headers

2. **Console Tab**
   - Check for JavaScript errors
   - Verify toast notifications (currently console.log)
   - Check sessionStorage for quiz data

3. **Application Tab (Storage)**
   - Check `sessionStorage` for `quiz_{id}` key
   - Verify quiz data is stored correctly

## Common Issues & Solutions

### Issue 1: "Not enough questions available"
**Solution:** Make sure chapters have at least 10 questions

### Issue 2: "Failed to create quiz"
**Solution:** 
- Check backend logs
- Verify chapters exist
- Check database has questions

### Issue 3: Timer not working
**Solution:**
- Check `react-countdown` is installed
- Verify browser console for errors
- Check if quiz ID is valid

### Issue 4: Results not loading
**Solution:**
- Verify ResultController route exists
- Check backend returns proper response format
- Verify result ID matches quiz ID

### Issue 5: Questions not displaying
**Solution:**
- Check sessionStorage has quiz data
- Verify quiz was created successfully
- Check browser console for errors

## Quick Test Checklist

- [ ] Can login as student
- [ ] Can navigate to quiz create page
- [ ] Can select chapters
- [ ] Can set number of questions (10-50)
- [ ] Can select difficulty level
- [ ] Quiz is generated successfully
- [ ] Questions are displayed
- [ ] Timer is running
- [ ] Can select answers
- [ ] Can navigate between questions
- [ ] Progress bar updates
- [ ] Mini-map shows answered questions
- [ ] Can submit quiz
- [ ] Results page shows score
- [ ] Can review questions
- [ ] Correct/incorrect answers are highlighted
- [ ] Timer auto-submits when expired

## Performance Testing

1. **Large Quiz Test**
   - Create quiz with 50 questions
   - Verify all questions load
   - Check navigation performance

2. **Multiple Quizzes**
   - Create multiple quizzes
   - Verify results are stored separately
   - Check results list displays correctly

## Security Testing

1. **Authentication**
   - Try accessing quiz endpoints without token
   - Should return 401 Unauthorized

2. **Authorization**
   - Try accessing another student's results
   - Should only see own results

3. **Validation**
   - Try submitting invalid quiz data
   - Should return validation errors

## Troubleshooting Commands

**Check Backend Logs:**
```bash
tail -f apps/backend/storage/logs/laravel.log
```

**Clear Laravel Cache:**
```bash
cd apps/backend
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

**Check Frontend Build:**
```bash
cd apps/frontend
npm run build
```

**Check TypeScript Errors:**
```bash
cd apps/frontend
npm run lint
```

