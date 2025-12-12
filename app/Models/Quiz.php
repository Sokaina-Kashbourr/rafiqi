<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    protected $fillable = [
        'student_id',
        'chapters', // JSON array of chapter IDs included in the quiz
        'num_of_questions',
        'level',
        'status',
        
    ];

    // Define relationship with Student model
    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id');
    }

    // Define m-to-m relationship with quizQuestion model 
    public function quizQuestions()
    {
        return $this->hasMany(QuizQuestion::class, 'quiz_id');
    }

    public function questions()
    {
        return $this->belongsToMany(Question::class, 'quiz_questions', 'quiz_id', 'question_id')
        ->withPivot('order')->withTimestamps();
    }
}
