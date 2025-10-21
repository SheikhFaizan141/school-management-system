<?php

namespace App\Http\Controllers\FeeManagement;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassroomController extends Controller
{
    /**
     * Display a listing of classrooms
     */
    public function index()
    {
        $classrooms = Classroom::withCount('students')->get();

        return Inertia::render('FeeManagement/Classes/Index', [
            'classrooms' => $classrooms
        ]);
    }

    /**
     * Store a newly created classroom
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:classrooms,name'
        ]);

        Classroom::create($request->only('name'));

        return redirect()->back()->with('success', 'Classroom created successfully.');
    }

    /**
     * Update the specified classroom
     */
    public function update(Request $request, Classroom $classroom)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:classrooms,name,' . $classroom->id
        ]);

        $classroom->update($request->only('name'));

        return redirect()->back()->with('success', 'Classroom updated successfully.');
    }

    /**
     * Remove the specified classroom
     */
    public function destroy(Classroom $classroom)
    {
        // Prevent deletion if classroom has students
        if ($classroom->students()->exists()) {
            return redirect()->back()->with('error', 'Cannot delete classroom with students.');
        }

        $classroom->delete();

        return redirect()->back()->with('success', 'Classroom deleted successfully.');
    }
}
