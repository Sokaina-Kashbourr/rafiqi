<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Stream;
use Illuminate\Http\Request;
use Illuminate\Database\QueryException;

class StudentController extends Controller
{
    public function index()
    {
        return User::where('role', 'student')
            ->with(['student.stream'])
            ->get();
    }

    public function show($id)
    {
        return User::where('role', 'student')
            ->where('id', $id)
            ->with(['student.stream'])
            ->firstOrFail();
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'username' => 'sometimes|string|max:255',
            'email' => 'sometimes|email',
            'stream' => 'sometimes|string|in:science,literature',
            'school_name' => 'sometimes|nullable|string|max:255',
            'phone_number' => 'sometimes|nullable|string|max:20',
            'city' => 'sometimes|nullable|string|max:255',
        ]);

        try {
            $user = User::where('role', 'student')->where('id', $id)->firstOrFail();
            $student = $user->student;

            // Update user fields
            if (isset($validated['name'])) {
                $user->name = $validated['name'];
            }
            if (isset($validated['username'])) {
                $user->username = $validated['username'];
            }
            $user->save();

            // Update student fields
            if ($student) {
                if (isset($validated['email'])) {
                    $student->email = $validated['email'];
                }
                if (isset($validated['stream'])) {
                    $stream = Stream::where('name', $validated['stream'])->firstOrFail();
                    $student->stream_id = $stream->id;
                }
                if (isset($validated['school_name'])) {
                    $student->school_name = $validated['school_name'];
                }
                if (isset($validated['phone_number'])) {
                    $student->phone_number = $validated['phone_number'];
                }
                if (isset($validated['city'])) {
                    $student->city = $validated['city'];
                }
                $student->save();
            }

            return response()->json([
                'message' => 'Student updated successfully',
                'data' => $user->load(['student.stream']),
            ], 200);
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                $errorMessage = $e->getMessage();
                if (strpos($errorMessage, 'username') !== false) {
                    return response()->json([
                        'message' => 'This username is already taken. Please choose a different username.',
                    ], 422);
                } elseif (strpos($errorMessage, 'email') !== false) {
                    return response()->json([
                        'message' => 'This email address is already registered. Please use a different email.',
                    ], 422);
                }
                return response()->json([
                    'message' => 'A record with this information already exists. Please check your input and try again.',
                ], 422);
            }
            throw $e;
        }
    }

    public function destroy($id)
    {
        $user = User::where('role', 'student')->findOrFail($id);
        $user->delete();
        return response()->json(['message' => 'Student deleted successfully']);
    }
}
