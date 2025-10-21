<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FeePayment extends Model
{
    use HasFactory;

    protected $fillable = ['student_id', 'amount_paid', 'payment_date'];

    protected $casts = [
        'payment_date' => 'date',
    ];

    /**
     * Relationship with Student
     */
    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}
