<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use Illuminate\Database\QueryException;

class CourseController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        if (!$user->center) {
            return response()->json(['message' => 'Center profile not found'], 404);
        }
        
        $centerId = $user->center->id;
        return response()->json(
            Course::where('center_id', $centerId)
                ->with('subject')
                ->get()
        );
    }

    public function show($id)
    {
        $user = auth()->user();
        if (!$user->center) {
            return response()->json(['message' => 'Center profile not found'], 404);
        }
        
        $centerId = $user->center->id;
        $course = Course::where('center_id', $centerId)
            ->with('subject')
            ->findOrFail($id);
        return response()->json($course);
    }

    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'subject_id' => 'required|integer|exists:subjects,id',
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'teacher' => 'required|string|max:255',
                'start_date' => 'required|date',
                'end_date' => 'nullable|date|after:start_date',
                'status' => 'sometimes|in:available,done',
            ]);

            $user = auth()->user();
            if (!$user->center) {
                return response()->json(['message' => 'Center profile not found'], 404);
            }
            
            $course = Course::create([
                ...$data,
                'center_id' => $user->center->id,
                'status' => $data['status'] ?? 'available',
            ]);

            return response()->json([
                'message' => 'Course created successfully',
                'data' => $course->load('subject'),
            ], 201);
        } catch (QueryException $e) {
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A course with this title already exists. Please choose a different title.',
                ], 422);
            }
            throw $e;
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $user = auth()->user();
            if (!$user->center) {
                return response()->json(['message' => 'Center profile not found'], 404);
            }
            
            $centerId = $user->center->id;
            $course = Course::where('center_id', $centerId)->findOrFail($id);

            $data = $request->validate([
                'subject_id' => 'sometimes|integer|exists:subjects,id',
                'title' => 'sometimes|string|max:255',
                'description' => 'sometimes|nullable|string',
                'teacher' => 'sometimes|string|max:255',
                'start_date' => 'sometimes|date',
                'end_date' => 'sometimes|nullable|date|after:start_date',
                'status' => 'sometimes|in:available,done',
            ]);

            $course->update($data);

            return response()->json([
                'message' => 'Course updated successfully',
                'data' => $course->load('subject'),
            ], 200);
        } catch (QueryException $e) {
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A course with this title already exists. Please choose a different title.',
                ], 422);
            }
            throw $e;
        }
    }

    public function destroy($id)
    {
        $user = auth()->user();
        if (!$user->center) {
            return response()->json(['message' => 'Center profile not found'], 404);
        }
        
        $centerId = $user->center->id;
        $course = Course::where('center_id', $centerId)->findOrFail($id);
        $course->delete();

        return response()->json([
            'message' => 'Course deleted successfully',
        ]);
    }
}
