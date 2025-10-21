<?php

namespace App\Http\Controllers\FeeManagement;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    /**
     * Display a listing of students
     */
    public function index()
    {
        $students = Student::with(['classroom', 'feePayments'])
            ->get()
            ->map(function ($student) {
                return [
                    'id' => $student->id,
                    'name' => $student->name,
                    'classroom_id' => $student->classroom_id,
                    'classroom_name' => $student->classroom->name,
                    'total_fee' => $student->total_fee,
                    'paid_amount' => $student->paid_amount,
                    'pending_amount' => $student->pending_amount,
                    'payment_status' => $student->payment_status,
                    'is_fully_paid' => $student->is_fully_paid,
                ];
            });

        $classrooms = Classroom::all();

        return Inertia::render('FeeManagement/Students/Index', [
            'students' => $students,
            'classrooms' => $classrooms
        ]);
    }

    /**
     * Store a newly created student
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'classroom_id' => 'required|exists:classrooms,id',
            'total_fee' => 'required|numeric|min:0'
        ]);

        Student::create($request->only('name', 'classroom_id', 'total_fee'));

        return redirect()->back()->with('success', 'Student created successfully.');
    }

    /**
     * Update the specified student
     */
    public function update(Request $request, Student $student)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'classroom_id' => 'required|exists:classrooms,id',
            'total_fee' => 'required|numeric|min:0'
        ]);

        $student->update($request->only('name', 'classroom_id', 'total_fee'));

        return redirect()->back()->with('success', 'Student updated successfully.');
    }

    /**
     * Remove the specified student
     */
    public function destroy(Student $student)
    {
        $student->delete();

        return redirect()->back()->with('success', 'Student deleted successfully.');
    }
}
