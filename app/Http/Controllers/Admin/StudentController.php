<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\User;
use App\Http\Resources\Admin\StudentResource;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $centerQuery = User::query();

        $centerQuery->where('role', 'center');

        $centers = $centerQuery->with('center')->get();

        return StudentResource::collection($centers);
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

    public function store(Request $request)
    {
        $validated = $request->validate([
            'school_name' => 'required|string|max:255',
            'city'       => 'required|string|max:255',
            'phone_number'      => 'required|string|max:13',
            'stream'     => 'required|string|in:science,literature',
        ]);

        // Hash password before storing
        $validated['password'] = bcrypt($validated['password']);

        $student = Student::create($validated);

        return response()->json([
            'message' => 'Student created successfully',
            'student' => $student,
        ], 201);
    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $student = Student::findOrFail($id);
        return response()->json(['student' => $student], 200);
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
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'school_name' => 'sometimes|required|string|max:255',
            'city'       => 'sometimes|nullable|string|max:255',
            'phone_number'      => 'sometimes|nullable|string|max:13',
            'password'   => 'sometimes|nullable|string|min:8',
            'stream'     => 'sometimes|required|string|in:science,literature',
        ]);
        $student = Student::findOrFail($id);

        if (isset($validated['password'])) {
            $validated['password'] = bcrypt($validated['password']);
        }

        $student->update($validated);

        return response()->json([
            'message' => 'Student updated successfully.',
            'student' => $student->fresh(),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $student = Student::findOrFail($id);
        $student->delete();

        return response()->json([
            'message' => 'Student deleted successfully',
        ], 200);
    }
}
