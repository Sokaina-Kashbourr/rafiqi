<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Models\User;



class AuthController extends Controller
{
    public function signup(Request $request)
    {
        $inputs = $request->validate([
            //user
            'name'=>['required'],
            'username'=>['required','unique:users'],
            'password'=>['required'],
            //student
            'phone_number'=>['required'],
            'address'=>['required'],
            'email'=>['required','email']
        ]);
        $inputs['role'] = 'student';
        $inputs['password'] = Hash::make($inputs['password']);

        try {
            // Start the transaction
            $user = DB::transaction(function () use ($inputs) {
                // create the User
                $user = User::create($inputs);
                //create the related profile Student
                $user->student()->create($inputs);

                return $user;
            });

            return response()->json([
                'message' => 'User and profile created successfully',
                'user' => $user->load('student')
            ], 201);

        } catch (\Exception $e) {

            return response()->json([
                'message' => 'Signup failed',
                'error' => $e->getMessage()
            ], 500);
        }



    }
}
