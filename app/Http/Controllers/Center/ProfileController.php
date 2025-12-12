<?php

namespace App\Http\Controllers\Center;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Center;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $center = Center::findOrFail($id);
        return response()->json(['center' => $center], 200);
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
        $request->validate([
            'name'        => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
            'location'    => 'sometimes|string|max:500',
            'phone'       => 'sometimes|string|max:13',
            'image'       => 'sometimes|nullable|mimes:png,jpg|max:2048'
        ]);

        $center = Center::findOrFail($id);
        $centerData = $request->except('image');

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $newPath = $image->store('centers', 'public');
            
            $centerData['img_url'] = Storage::url($newPath);

            // need the path relative to the 'public' disk root, which means removing the '/storage' prefix added by Storage::url()
            if ($center->img_url) {
                $oldFilePath = str_replace('/storage/', '', $center->img_url);

                if (Storage::disk('public')->exists($oldFilePath)) {
                    Storage::disk('public')->delete($oldFilePath);
                }
            }
        }

        $center->update($centerData);

        return response()->json([
            'message' => 'Center updated successfully',
            'center'  => $centerData,
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $center = Center::findOrFail($id);
        $center->delete();

        return response()->json([
            'message' => 'Center deleted successfully',
        ], 200);
    }
}
