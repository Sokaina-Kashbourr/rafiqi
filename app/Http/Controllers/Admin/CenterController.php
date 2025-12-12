<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Center;
use Illuminate\Support\Facades\Storage;


class CenterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $centers = Center::all();
        return response()->json(['centers' => $centers], 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'location'    => 'required|string|max:500',
            'phone'       => 'required|string|max:13',
            'image'       => 'nullable|mimes:png,jpg|max:2048'
        ]);

        $center = $request->except('image');

        if($request->hasFile('image'))
        {
            $image = $request->file('image');
            $path = $image->store('centers','public');
            $center['img_url']=Storage::url($path);
        }
        $center = Center::create($center);

        return response()->json([
            'message' => 'Center created successfully',
            'center' => $center,
        ], 201);
    }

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
