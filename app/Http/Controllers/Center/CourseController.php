<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(string $centerId)
    {
        $courses = Course::where('center_id', $centerId)->all();
        return response()->json(['data' => $courses], 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, string $centerId)
    {
        $validated = $request->validate([
            'subject_id'    => 'required|integer|exists:subjects,id',
            'center_id'     => 'sometimes|integer|exists:subjects,id',
            'title'         => 'required|string|max:255',
            'description'   => 'nullable|string',
            'teacher'       => 'required|string|max:255',
            'start_date'    => 'required|date',
            'end_date'      => 'required|date|after_or_equal:startDate',
        ]);

        $course = Course::create([
            'subject_id'  => $validated['subject_id'],
            'center_id'   => $centerId,
            'title'       => $validated['title'],
            'description' => $validated['description'],
            'teacher'     => $validated['teacher'],
            'start_date'  => $validated['start_date'],
            'end_date'    => $validated['end_date'],
            'status'      => 'available'
        ]);

        return response()->json([
            'message' => 'Course created successfully',
            'course'  => $course,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $centerId, string $id)
    {
        $course = Course::where('center_id', $centerId)
                        ->where('course_id', $id)->firstOrFail();
        return response()->json(['data' => $course], 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $centerId, string $id)
    {
        $validated = $request->validate([
            'subjectId'    => 'sometimes|integer|exists:subjects,id',
            'center_id'    => 'sometimes|integer|exists:subjects,id',
            'title'        => 'sometimes|string|max:255',
            'description'  => 'sometimes|nullable|string',
            'teacher'      => 'sometimes|string|max:255',
            'startDate'    => 'sometimes|date',
            'endDate'      => 'sometimes|date|after_or_equal:startDate',
            'status'       => 'sometimes|'
        ]);

        $course = Course::findOrFail($id);

        $course->update($validated);
        return response()->json([
            'message' => 'Course updated successfully',
            'course'  => $course,
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $centerId, string $id)
    {
        $course = Course::findOrFail($id);
        $course->delete();
        return response()->json([
            'message' => 'Course deleted successfully',
        ], 200);
    }
}
