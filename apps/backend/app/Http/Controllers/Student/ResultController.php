<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Result;
use Illuminate\Http\Request;

class ResultController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $studentId = auth()->user()->student->id;
        $results = Result::where('student_id', $studentId)
            ->with('resultDetails.question')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($result) {
                // Calculate totals from resultDetails
                $resultDetailsCount = $result->resultDetails->count();
                $correctCount = $result->resultDetails->where('is_correct', true)->count();
                
                // Convert to array and add computed fields
                $resultArray = $result->toArray();
                $resultArray['total_questions'] = $resultDetailsCount;
                $resultArray['correct_answers'] = $correctCount;
                $resultArray['resultDetails'] = $result->resultDetails->toArray();
                $resultArray['details'] = $result->resultDetails->toArray(); // Alias for frontend compatibility
                
                return $resultArray;
            });

        return response()->json($results->values());
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $studentId = auth()->user()->student->id;
        $result = Result::where('id', $id)
            ->where('student_id', $studentId)
            ->with('resultDetails.question')
            ->firstOrFail();

        // Calculate totals from resultDetails
        $resultDetailsCount = $result->resultDetails->count();
        $correctCount = $result->resultDetails->where('is_correct', true)->count();
        
        // Convert to array and add computed fields
        $resultArray = $result->toArray();
        $resultArray['total_questions'] = $resultDetailsCount;
        $resultArray['correct_answers'] = $correctCount;
        $resultArray['resultDetails'] = $result->resultDetails->toArray();
        $resultArray['details'] = $result->resultDetails->toArray(); // Alias for frontend compatibility

        return response()->json($resultArray);
    }
}
