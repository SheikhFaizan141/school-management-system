<?php

use App\Http\Controllers\FeeManagement\ClassroomController;
use App\Http\Controllers\FeeManagement\FeePaymentController;
use App\Http\Controllers\FeeManagement\FeeReportController;
use App\Http\Controllers\FeeManagement\StudentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware(['auth'])->group(function () {
    Route::prefix('fee-management')->group(function () {

        // Classroom routes
        Route::resource('classes', ClassroomController::class);

        // Student routes
        Route::resource('students', StudentController::class);

        // Payment routes
        Route::resource('payments', FeePaymentController::class)->only(['index', 'store']);

        // Report routes
        Route::get('reports', [FeeReportController::class, 'index'])->name('reports.index');
        Route::get('reports/{classroom}', [FeeReportController::class, 'show'])->name('reports.show');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
