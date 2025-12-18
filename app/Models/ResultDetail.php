<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ResultDetail extends Model
{
    protected $fillable = [
        'result_id','question_id','student_answer',
        'is_correct','feedback','question_snapshot'
    ];

    protected $casts = [
        'question_snapshot' => 'array',
        'is_correct' => 'boolean'
    ];

    // Define relationship with Result model & Question model that resultDetail belongs to
    public function result()
    {
        return $this->belongsTo(Result::class, 'result_id');
    }

    public function question()
    {
        return $this->belongsTo(Question::class, 'question_id');
    }
}
