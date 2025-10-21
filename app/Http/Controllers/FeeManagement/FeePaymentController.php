<?php

namespace App\Http\Controllers\FeeManagement;

use App\Http\Controllers\Controller;
use App\Models\FeePayment;
use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FeePaymentController extends Controller
{
    /**
     * Display a listing of fee payments
     */
    public function index()
    {
        $payments = FeePayment::with('student.classroom')
            ->orderBy('payment_date', 'desc')
            ->get()
            ->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'student_name' => $payment->student->name,
                    'classroom_name' => $payment->student->classroom->name,
                    'amount_paid' => $payment->amount_paid,
                    'payment_date' => $payment->payment_date->format('Y-m-d'),
                    'formatted_date' => $payment->payment_date->format('M d, Y'),
                ];
            });

        $students = Student::with('classroom')->get()->map(function ($student) {
            return [
                'id' => $student->id,
                'name' => $student->name,
                'classroom_name' => $student->classroom->name,
                'total_fee' => $student->total_fee,
                'paid_amount' => $student->paid_amount,
                'pending_amount' => $student->pending_amount,
            ];
        });

        return Inertia::render('FeeManagement/Payments/Index', [
            'payments' => $payments,
            'students' => $students
        ]);
    }

    /**
     * Store a newly created fee payment
     */
    public function store(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:students,id',
            'amount_paid' => 'required|numeric|min:0.01',
            'payment_date' => 'required|date'
        ]);

        $student = Student::findOrFail($request->student_id);

        // Check if payment exceeds pending amount
        $pendingAmount = $student->pending_amount;
        if ($request->amount_paid > $pendingAmount) {
            return redirect()->back()->with('error', 'Payment amount cannot exceed pending amount.');
        }

        FeePayment::create($request->only('student_id', 'amount_paid', 'payment_date'));

        return redirect()->back()->with('success', 'Payment recorded successfully.');
    }
}
