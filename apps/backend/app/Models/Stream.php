<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Stream extends Model
{
    protected $fillable = ['name', 'description'];

    /**
     * Get all subjects for this stream
     */
    public function subjects()
    {
        return $this->hasMany(Subject::class);
    }

    /**
     * Get all students for this stream
     */
    public function students()
    {
        return $this->hasMany(Student::class);
    }
}
