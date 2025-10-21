<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Student extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'classroom_id', 'total_fee'];

    /**
     * Relationship with Classroom
     */
    public function classroom(): BelongsTo
    {
        return $this->belongsTo(Classroom::class);
    }

    /**
     * Relationship with Fee Payments
     */
    public function feePayments(): HasMany
    {
        return $this->hasMany(FeePayment::class);
    }

    /**
     * Calculate total paid amount
     */
    public function getPaidAmountAttribute()
    {
        return $this->feePayments->sum('amount_paid');
    }

    /**
     * Calculate pending amount
     */
    public function getPendingAmountAttribute()
    {
        return $this->total_fee - $this->paid_amount;
    }

    /**
     * Check if fee is fully paid
     */
    public function getIsFullyPaidAttribute()
    {
        return $this->pending_amount <= 0;
    }

    /**
     * Get payment status
     */
    public function getPaymentStatusAttribute()
    {
        if ($this->is_fully_paid) return 'paid';
        if ($this->paid_amount > 0) return 'partial';
        return 'pending';
    }
}
