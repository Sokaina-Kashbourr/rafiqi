<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subject extends Model
{
    protected $fillable = ['name', 'stream_id'];

    /**
     * Get the stream that owns this subject
     */
    public function stream()
    {
        return $this->belongsTo(Stream::class);
    }

    public function chapters()
    {
        return $this->hasMany(Chapter::class);
    }


    public function courses()
    {
        return $this->hasMany(Course::class, 'subject_id','id');
    }

    public function centers()
    {
        return $this->belongsToMany(Center::class, 'courses', 'subject_id', 'center_id')
        ->withPivot(['title','description','start_date','end_date'])->withTimestamps();
    }
}
