<?php

namespace Database\Seeders;

use App\Models\Classroom;
use App\Models\FeePayment;
use App\Models\Student;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::firstOrCreate(
        //     ['email' => 'test@example.com'],
        //     [
        //         'name' => 'Test User',
        //         'password' => 'password',
        //         'email_verified_at' => now(),
        //     ]
        // );

        // Create classrooms
        $classes = Classroom::factory()->createMany([
            ['name' => 'Grade 1'],
            ['name' => 'Grade 2'],
            ['name' => 'Grade 3'],
            ['name' => 'Grade 4'],
        ]);

        // Create students for each class
        $classes->each(function ($class) {
            $students = Student::factory()->count(12)->create([
                'classroom_id' => $class->id,
                'total_fee' => rand(1000, 5000), // Random total fee between 1000 and 5000
            ]);

            // Create fee payments for students
            $students->each(function ($student) {
                $totalFee = $student->total_fee;

                // Randomly decide payment status
                $paymentStatus = rand(0, 2); // 0: no payment, 1: partial, 2: full

                if ($paymentStatus === 0) {
                    // No payment
                    return;
                }

                if ($paymentStatus === 1) {
                    // Partial payment (30-80% of total fee)
                    $amountPaid = $totalFee * (rand(30, 80) / 100);
                    FeePayment::factory()->create([
                        'student_id' => $student->id,
                        'amount_paid' => $amountPaid,
                        'payment_date' => now()->subDays(rand(1, 30)),
                    ]);
                } else {
                    // Full payment (might be multiple payments)
                    $firstPayment = $totalFee * (rand(50, 80) / 100);
                    $secondPayment = $totalFee - $firstPayment;

                    FeePayment::factory()->create([
                        'student_id' => $student->id,
                        'amount_paid' => $firstPayment,
                        'payment_date' => now()->subDays(rand(15, 30)),
                    ]);

                    FeePayment::factory()->create([
                        'student_id' => $student->id,
                        'amount_paid' => $secondPayment,
                        'payment_date' => now()->subDays(rand(1, 14)),
                    ]);
                }
            });
        });
    }
}
