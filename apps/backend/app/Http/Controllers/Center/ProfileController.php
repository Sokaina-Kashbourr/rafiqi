<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Center;
use App\Models\Subject;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    /**
     * Display the authenticated center's profile.
     */
    public function show()
    {
        $user = auth()->user();
        $center = Center::where('user_id', $user->id)
            ->with('user')
            ->firstOrFail();
        
        return response()->json([
            'data' => [
                'id' => $center->id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'location' => $center->location,
                'phone_number' => $center->phone_number,
                'description' => $center->description,
                'img_url' => $center->img_url,
                'status' => $user->status,
            ]
        ], 200);
    }

    /**
     * Update the authenticated center's profile.
     */
    public function update(Request $request)
    {
        $request->validate([
            'description' => 'sometimes|nullable|string',
            'location'    => 'sometimes|string|max:500',
            'phone_number' => 'sometimes|string|max:13',
            'image'       => 'sometimes|nullable|mimes:png,jpg,jpeg|max:2048'
        ]);

        $user = auth()->user();
        $center = Center::where('user_id', $user->id)->firstOrFail();
        $centerData = $request->except('image');

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $newPath = $image->store('centers', 'public');
            
            $centerData['img_url'] = Storage::url($newPath);

            // Delete old image if exists
            if ($center->img_url) {
                $oldFilePath = str_replace('/storage/', '', $center->img_url);
                if (Storage::disk('public')->exists($oldFilePath)) {
                    Storage::disk('public')->delete($oldFilePath);
                }
            }
        }

        $center->update($centerData);

        return response()->json([
            'message' => 'Profile updated successfully',
            'data' => [
                'id' => $center->id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'location' => $center->location,
                'phone_number' => $center->phone_number,
                'description' => $center->description,
                'img_url' => $center->img_url,
                'status' => $user->status,
            ]
        ], 200);
    }

    /**
     * Get all subjects (for center to select when creating courses)
     */
    public function getSubjects()
    {
        $subjects = Subject::with('stream')
            ->withCount('chapters')
            ->get();
        return response()->json(['subjects' => $subjects], 200);
    }
}
