<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Center;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
use App\Http\Resources\Admin\CenterResource;


class CenterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $centerQuery = User::query();

        $centerQuery->where('role', 'center');

        
        $centers = $centerQuery->with('center')->get();

        return CenterResource::collection($centers);

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }
    public function show(string $id)
    {
        $center = User::where('role', 'center')
            ->with('center')
            ->findOrFail($id);

        return new CenterResource($center);

    }


    public function approve($user_id)
    {
        
        
        $user = User::findOrFail($user_id); 

            
        if ($user->status === 'approve') {
            return response()->json([
                'message' => 'This user is already an approved center.'
            ], 409); 
        }

        $user->approve(); 
        
        return response()->json([
            'message' => 'center approved successfully',
            'user_id' => $user->id
        ], 200);
    }   

    public function block($user_id)
    {
        $user = User::where('role', 'center')
            ->where('status', '!=', 'blocked')
            ->where('id', $user_id)
            ->firstOrFail();

        $user->update([
            'status' => 'blocked'
        ]);

        return response()->json([
            'message' => 'center has been blocked successfully',
            'status'  => $user->status
        ]);
    }
}
