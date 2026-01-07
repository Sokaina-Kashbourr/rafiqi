<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\User;
use App\Models\Stream;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    /**
     * Get the authenticated student's profile
     */
    public function show(Request $request)
    {
        $user = $request->user();
        $user->load(['student.stream']);
        return response()->json($user);
    }

    /**
     * Update the authenticated student's profile
     */
    public function update(Request $request)
    {
        $user = $request->user();
        $student = $user->student;

        if (!$student) {
            return response()->json(['message' => 'Student profile not found'], 404);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:students,email,' . $student->id,
            'phone_number' => 'sometimes|nullable|string|max:20',
            'city' => 'sometimes|nullable|string|max:255',
            'school_name' => 'sometimes|nullable|string|max:255',
            'password' => 'sometimes|nullable|min:6',
        ]);

        // Prevent stream changes from the profile update
        unset($validated['stream_id']);

        // Update user name if provided
        if (isset($validated['name'])) {
            $user->name = $validated['name'];
            $user->save();
        }

        // Update password if provided
        if (isset($validated['password'])) {
            $user->password = Hash::make($validated['password']);
            $user->save();
        }

        // Update student profile
        $student->fill($validated);
        $student->save();

        // Reload relationships
        $user->load(['student.stream']);

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }
}
