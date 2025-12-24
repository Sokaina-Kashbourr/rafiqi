<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Center;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required',
            'username' => 'required|unique:users',
            'password' => 'required|min:6',
            'location' => 'required',
            'phone_number' => 'required'
        ]);

        $user = User::create([
            'name' => $data['name'],
            'username' => $data['username'],
            'password' => Hash::make($data['password']),
            'role' => 'center',
            'status' => 'pending'
        ]);

        Center::create([
            'user_id' => $user->id,
            'location' => $data['location'],
            'phone_number' => $data['phone_number']
        ]);

        return response()->json(['message' => 'Center registered, waiting approval']);
    }

    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required',
            'password' => 'required'
        ]);

        $user = User::where('username', $request->username)
            ->where('role', 'center')
            ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        if ($user->status !== 'approve') {
            return response()->json(['message' => 'Account not approved'], 403);
        }

        return response()->json([
            'token' => $user->createToken('center')->plainTextToken
        ]);
    }
}
