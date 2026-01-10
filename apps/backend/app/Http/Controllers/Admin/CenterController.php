<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;

class CenterController extends Controller
{
    public function index()
    {
        return User::where('role', 'center')
            ->with('center')
            ->get();
    }

    public function show($id)
    {
        return User::where('role', 'center')
            ->where('id', $id)
            ->with('center')
            ->firstOrFail();
    }

    public function destroy($id)
    {
        $user = User::where('role', 'center')->findOrFail($id);
        $user->delete();
        return response()->json(['message' => 'Center deleted successfully']);
    }

    public function approve($id)
    {
        $user = User::findOrFail($id);
        $user->update(['status' => 'approve']);
        return response()->json(['message' => 'Center approved']);
    }

    public function block($id)
    {
        $user = User::findOrFail($id);
        $user->update(['status' => 'blocked']);
        return response()->json(['message' => 'Center blocked']);
    }
}
