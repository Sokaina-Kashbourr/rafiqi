<?php

namespace App\Http\Controllers\Center;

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
            'name'=>['required','string'],
            'username'=>['required','unique:users','string'],
            'password'=>['required','min:8'],
            // center
            'decription'=>['required','string'],
            'location'=>['required','string','max:500'],
            'phone_number'=>['required','string','min:9']
        ]);

        $inputs['role'] = 'center';
        $inputs['status'] = 'pending';
        $inputs['password'] = Hash::make($inputs['password']);

        try {
            // Start the transaction
            $user = DB::transaction(function () use ($inputs) {
                // create the User
                $user = User::create($inputs);
                //create the related profile center
                $user->center()->create($inputs);

                return $user;
            });

            return response()->json([
                'message'=>'you ware signup wait for approve'
                // 'user' => $user->load('center')
            ], 201);

        } catch (\Exception $e) {

            return response()->json([
                'message' => 'Signup failed',
                'error' => $e->getMessage()
            ], 500);
        }

    }
}
