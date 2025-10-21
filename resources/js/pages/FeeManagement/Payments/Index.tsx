import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';

import { PaymentsPageProps, Student, FeePayment } from '@/types/fee-management';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import FeeManagementLayout from '@/layouts/FeeManagementLayout';
import { Label } from '@/components/ui/label';

interface PaymentFormData {
  student_id: string;
  amount_paid: string;
  payment_date: string;
}

const PaymentsIndex: React.FC<PaymentsPageProps> = ({ payments, students }) => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const { 
    data, 
    setData, 
    post, 
    processing, 
    errors, 
    reset 
  } = useForm<PaymentFormData>({
    student_id: '',
    amount_paid: '',
    payment_date: new Date().toISOString().split('T')[0]
  });

  const handleStudentChange = (studentId: string) => {
    setData('student_id', studentId);
    const student = students.find(s => s.id.toString() === studentId);
    setSelectedStudent(student || null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/fee-management/payments', {
      onSuccess: () => {
        setIsCreateDialogOpen(false);
        reset();
        setSelectedStudent(null);
      }
    });
  };

  return (
    <FeeManagementLayout>
      <Head title="Fee Payments" />

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Fee Payments</h1>
            <p className="text-gray-600">Record and manage student fee payments</p>
          </div>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen} >
            <DialogTrigger asChild>
              <Button>Record Payment</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record New Payment</DialogTitle>
                <DialogDescription>
                  Record a fee payment for a student.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="student_id">Student</Label>
                  <Select
                    value={data.student_id}
                    onValueChange={handleStudentChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a student" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((student: Student) => (
                        <SelectItem key={student.id} value={student.id.toString()}>
                          {student.name} - {student.classroom_name} (Pending: ₹{student.pending_amount})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.student_id && (
                    <p className="text-sm text-red-600 mt-1">{errors.student_id}</p>
                  )}
                </div>

                {selectedStudent && (
                  <div className="p-3 bg-gray-50 rounded-lg space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Total Fee:</span>
                      <span>₹{selectedStudent.total_fee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Already Paid:</span>
                      <span>₹{selectedStudent.paid_amount}</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Pending Amount:</span>
                      <span className="text-red-600">₹{selectedStudent.pending_amount}</span>
                    </div>
                  </div>
                )}
                
                <div>
                  <Label htmlFor="amount_paid">Amount Paid (₹)</Label>
                  <Input
                    id="amount_paid"
                    type="number"
                    step="0.01"
                    value={data.amount_paid}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData('amount_paid', e.target.value)}
                    placeholder="Enter payment amount"
                    required
                  />
                  {errors.amount_paid && (
                    <p className="text-sm text-red-600 mt-1">{errors.amount_paid}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="payment_date">Payment Date</Label>
                  <Input
                    id="payment_date"
                    type="date"
                    value={data.payment_date}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData('payment_date', e.target.value)}
                    required
                  />
                  {errors.payment_date && (
                    <p className="text-sm text-red-600 mt-1">{errors.payment_date}</p>
                  )}
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={processing}>
                    {processing ? 'Recording...' : 'Record Payment'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>
              Recent fee payments recorded in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Amount Paid</TableHead>
                  <TableHead>Payment Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment: FeePayment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.student_name}</TableCell>
                    <TableCell>{payment.classroom_name}</TableCell>
                    <TableCell>₹{payment.amount_paid}</TableCell>
                    <TableCell>{payment.formatted_date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </FeeManagementLayout>
  );
};

export default PaymentsIndex;