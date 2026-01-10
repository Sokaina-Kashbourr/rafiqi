<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Subject;
use App\Models\Stream;
use App\Models\Chapter;
use App\Models\Question;
use Illuminate\Database\QueryException;


class SubjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $subjects = Subject::with('stream')
            ->withCount('chapters')
            ->get();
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

        try {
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
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A subject with this name already exists. Please choose a different name.',
                ], 422);
            }
            throw $e;
        }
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
        
        try {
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
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A subject with this name already exists. Please choose a different name.',
                ], 422);
            }
            throw $e;
        }
    }

    /**
     * Remove the specified resource from storage.
     * This will also delete all chapters and questions associated with this subject.
     */
    public function destroy(string $id)
    {
        try {
            $subject = Subject::findOrFail($id);
            
            // Get all chapters for this subject
            $chapters = Chapter::where('subject_id', $subject->id)->get();
            
            // Delete all questions for each chapter
            foreach ($chapters as $chapter) {
                Question::where('chapter_id', $chapter->id)->delete();
            }
            
            // Delete all chapters for this subject
            Chapter::where('subject_id', $subject->id)->delete();
            
            // Finally, delete the subject
            $subject->delete();

            return response()->json([
                'message' => 'Subject and all its chapters and questions deleted successfully'
            ]);
        } catch (QueryException $e) {
            return response()->json([
                'message' => 'Failed to delete subject. Please try again.',
            ], 500);
        }
    }
}
