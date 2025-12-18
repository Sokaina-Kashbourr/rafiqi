<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Chapter extends Model
{
    protected $fillable = [
        'subject_id',
        'order',
        'title',
        'description',
        'videio_url',
    ];

    // Define relationship with Subject model
    public function subject()
    {
        return $this->belongsTo(Subject::class, 'subject_id');
    }

    public function question(){
        return $this->hasMany(Question::class);
    }
}
