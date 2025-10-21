<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Classroom extends Model
{
    use HasFactory;

    protected $fillable = ['name'];

    /**
     * Relationship with Students
     */
    public function students(): HasMany
    {
        return $this->hasMany(Student::class);
    }

    /**
     * Calculate total fees for this class
     */
    public function getTotalFeesAttribute()
    {
        return $this->students->sum('total_fee');
    }

    /**
     * Calculate paid fees for this class
     */
    public function getPaidFeesAttribute()
    {
        return $this->students->sum(function ($student) {
            return $student->feePayments->sum('amount_paid');
        });
    }

    /**
     * Calculate pending fees for this class
     */
    public function getPendingFeesAttribute()
    {
        return $this->total_fees - $this->paid_fees;
    }

    /**
     * Get payment progress percentage
     */
    public function getPaymentProgressAttribute()
    {
        if ($this->total_fees == 0) return 0;
        return ($this->paid_fees / $this->total_fees) * 100;
    }
}
