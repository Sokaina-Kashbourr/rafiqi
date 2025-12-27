<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'subject_id',
        'center_id',
        'title',
        'description',
        'teacher',
        'start_date',
        'end_date',
        'status'
    ];

    // Define relationship with Subject model & Center model that course belongs to
    public function subject()
    {
        return $this->belongsTo(Subject::class, 'subject_id');
    }

    public function center()
    {
        return $this->belongsTo(Center::class, 'center_id');
    }
}
