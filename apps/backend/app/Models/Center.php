<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Center extends Model
{
    protected $fillable = [
        'user_id',
        'description',
        'location',
        'phone_number',
        'img_url'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }


    // Define relationship with Course model
    public function courses()
    {
        return $this->belongsToMany(Course::class);
    }

    // Define many-to-many relationship with Subject model through Course
    public function subjects()
    {
        return $this->belongsToMany(Subject::class, 'courses', 'center_id', 'subject_id')
                    ->withPivot(['title','description','start_date','end_date'])->withTimestamps();
    }
}
