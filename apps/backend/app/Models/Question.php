<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    protected $fillable = [
        'chapter_id','question_text','question_type',
        'level','options','correct_option'
    ];

    protected $casts = [
        'options' => 'array'
    ];



    // Define relationship with Chapter model
    public function chapter()
    {
        return $this->belongsTo(Chapter::class, 'chapter_id');
    }

    // Define m-to-m relationship with quizQuestion model
    public function quizQuestion()
    {
        return $this->hasMany(QuizQuestion::class, 'question_id');
    }

    public function quizzes()
    {
        return $this->belongsToMany(Quiz::class, 'quiz_Question', 'question_id', 'quiz_id')
        ->withPivot('order')->withTimestamps();
    }

    // Define m-to-m relationship with ResultDetail model 
    public function resultDetails()
    {
        return $this->hasMany(ResultDetail::class, 'question_id');
    }

    public function results()
    {
        return $this->belongsToMany(Result::class, 'result_details', 'question_id', 'result_id')
        ->withPivot('is_correct','student_answer')->withTimestamps();
    }
}

