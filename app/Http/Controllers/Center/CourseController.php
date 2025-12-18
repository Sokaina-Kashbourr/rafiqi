<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;

class CourseController extends Controller
{
    public function index()
    {
        return Course::where('center_id', auth()->user()->center->id)->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'subject_id' => 'required|integer',
            'title' => 'required',
            'teacher' => 'required',
            'start_date' => 'required|date'
        ]);

        return Course::create([
            ...$data,
            'center_id' => auth()->user()->center->id,
            'status' => 'available'
        ]);
    }
}
