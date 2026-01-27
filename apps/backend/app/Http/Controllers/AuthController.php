<?php

namespace App\Http\Controllers;


use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

// use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $inputs = $request->validate([
            'username'=>['required','string','max:250'],
            'password'=>['required']
        ]);

        $user = User::where('username',$inputs['username'])->first();

        if(!$user || !Hash::check($inputs['password'],$user->password)){
            return response()->json([
                'message'=>'wrong username or password'
            ],401);
        }

        // Check if user is blocked before logging in
        if ($user->status === 'blocked') {
            return response()->json(['message' => 'Your account is suspended.'], 403);
        }

        // Check if center account is pending approval
        if ($user->role === 'center' && $user->status === 'pending') {
            return response()->json([
                'message' => 'Your account is pending approval. Please wait for administrator approval before logging in.'
            ], 403);
        }

        $token = $user->createToken('token')->plainTextToken;

        return response()->json([
            'access_token'=>$token,
            'type'        =>'Bearer',
            'user'        => $user
        ]);

    }
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Successfully logged out'
        ]);
    }
}
