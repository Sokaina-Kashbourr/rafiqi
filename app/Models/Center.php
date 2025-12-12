<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Center extends Model
{
    protected $fillable = [
        'name',
        'description',
        'location',
        'phone',
        'img_url'
    ];

    // Define relationship with Course model
    public function courses()
    {
        return $this->hasMany(Course::class, 'center_id');
    }

    // Define many-to-many relationship with Subject model through Course
    public function subjects()
    {
        return $this->belongsToMany(Subject::class, 'courses', 'center_id', 'subject_id')
        ->withPivot(['title','description','start_date','end_date'])->withTimestamps();;
    }
}
