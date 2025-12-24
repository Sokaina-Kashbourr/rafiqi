<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Subject;
use App\Models\Stream;


class SubjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $subjects = Subject::with('stream')->get();
        return response()->json(['subjects' => $subjects], 200);  
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'stream'        => 'required|string|in:science,literature', // Accept stream name
        ]);

        // Get stream by name and convert to stream_id
        $stream = Stream::where('name', $validated['stream'])->firstOrFail();
        
        $subject = Subject::create([
            'name' => $validated['name'],
            'stream_id' => $stream->id
        ]);
        
        return response()->json([
            'message' => 'Subject created successfully',
            'data' => $subject->load('stream'),
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $subject = Subject::with(['chapters', 'stream'])->findOrFail($id);
        return response()->json(['data' => $subject], 200);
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
        $validated = $request->validate([
            'name'          => 'sometimes|required|string|max:255',
            'stream'        => 'sometimes|required|string|in:science,literature', // Accept stream name
        ]);
        
        $subject = Subject::findOrFail($id);
        
        // Convert stream name to stream_id if provided
        $updateData = ['name' => $validated['name'] ?? $subject->name];
        if (isset($validated['stream'])) {
            $stream = Stream::where('name', $validated['stream'])->firstOrFail();
            $updateData['stream_id'] = $stream->id;
        }
        
        $subject->update($updateData);

        return response()->json([
            'message' => 'Subject updated successfully',
            'data' => $subject->load('stream'),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $subject= Subject::findOrFail($id);
        $subject->delete();

        return response()->json(['message' => 'Subject deleted successfully']);
    }
}
