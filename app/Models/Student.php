<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'email',
        'city',
        'school_name',
        'phone_number',
        'stream',
    ];
}
