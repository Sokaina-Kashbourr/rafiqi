<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Student;
use App\Models\Stream;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required',
            'username' => 'required|unique:users',
            'password' => 'required|min:6',
            'email' => 'required|email|unique:students',
            'stream' => 'required|in:science,literature' // Accept stream name, convert to ID
        ]);

        // Get stream by name
        $stream = Stream::where('name', $data['stream'])->firstOrFail();

        $user = User::create([
            'name' => $data['name'],
            'username' => $data['username'],
            'password' => Hash::make($data['password']),
            'role' => 'student',
            'status' => 'approve'
        ]);

        Student::create([
            'user_id' => $user->id,
            'email' => $data['email'],
            'stream_id' => $stream->id
        ]);

        return response()->json(['message' => 'Student registered']);
    }

    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required',
            'password' => 'required'
        ]);

        $user = User::where('username', $request->username)
            ->where('role', 'student')
            ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        if ($user->status !== 'approve') {
            return response()->json(['message' => 'Account not approved'], 403);
        }

        $token = $user->createToken('student')->plainTextToken;
        
        // Load student relationship
        $user->load('student');
        
        return response()->json([
            'token' => $token,
            'user' => $user
        ]);
    }

    public function me(Request $request)
    {
        $user = $request->user();
        $user->load('student');
        return response()->json($user);
    }
}
