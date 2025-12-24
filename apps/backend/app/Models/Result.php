<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Result extends Model
{
    protected $fillable = [
        'quiz_id','student_id','score','completed_at','meta'
    ];

    protected $casts = [
        'meta' => 'array',
        'completed_at' => 'datetime'
    ];


    // Define relationship with Quiz & Stident model
    public function quiz()
    {
        return $this->belongsTo(Quiz::class, 'quiz_id');
    }
    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id');
    }

    // Define m-to-m relationship with resultDetail model
    public function resultDetails()
    {
        return $this->hasMany(ResultDetail::class, 'result_id');
    }

    public function questions()
    {
        return $this->belongsToMany(Question::class, 'result_details', 'result_id', 'question_id')
        ->withPivot('is_correct')->withTimestamps();
    }
}
