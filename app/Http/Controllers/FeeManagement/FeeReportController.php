<?php

namespace App\Http\Controllers\FeeManagement;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FeeReportController extends Controller
{
    /**
     * Display fee summary per class
     */
    public function index()
    {
        $classrooms = Classroom::with(['students', 'students.feePayments'])->get()->map(function ($classroom) {
            $totalStudents = $classroom->students->count();
            $paidStudents = $classroom->students->filter(function ($student) {
                return $student->is_fully_paid;
            })->count();
            $pendingStudents = $totalStudents - $paidStudents;

            return [
                'id' => $classroom->id,
                'name' => $classroom->name,
                'total_students' => $totalStudents,
                'paid_students' => $paidStudents,
                'pending_students' => $pendingStudents,
                'total_fees' => $classroom->total_fees,
                'paid_fees' => $classroom->paid_fees,
                'pending_fees' => $classroom->pending_fees,
                'payment_progress' => round($classroom->payment_progress, 2),
            ];
        });

        // Overall summary
        $overallSummary = [
            'total_students' => $classrooms->sum('total_students'),
            'paid_students' => $classrooms->sum('paid_students'),
            'pending_students' => $classrooms->sum('pending_students'),
            'total_fees' => $classrooms->sum('total_fees'),
            'paid_fees' => $classrooms->sum('paid_fees'),
            'pending_fees' => $classrooms->sum('pending_fees'),
        ];

        if ($overallSummary['total_fees'] > 0) {
            $overallSummary['payment_progress'] = round(($overallSummary['paid_fees'] / $overallSummary['total_fees']) * 100, 2);
        } else {
            $overallSummary['payment_progress'] = 0;
        }

        return Inertia::render('FeeManagement/Reports/Index', [
            'classrooms' => $classrooms,
            'overallSummary' => $overallSummary
        ]);
    }

    /**
     * Display student-level details for a specific class
     */
    public function show($classroomId)
    {
        $classroom = Classroom::with(['students.feePayments'])->findOrFail($classroomId);

        $students = $classroom->students->map(function ($student) {
            return [
                'id' => $student->id,
                'name' => $student->name,
                'total_fee' => $student->total_fee,
                'paid_amount' => $student->paid_amount,
                'pending_amount' => $student->pending_amount,
                'payment_status' => $student->payment_status,
                'is_fully_paid' => $student->is_fully_paid,
                'last_payment_date' => $student->feePayments->max('payment_date')?->format('M d, Y') ?? 'No payments',
            ];
        });

        return Inertia::render('FeeManagement/Reports/Show', [
            'classroom' => [
                'id' => $classroom->id,
                'name' => $classroom->name,
            ],
            'students' => $students
        ]);
    }
}
