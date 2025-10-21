import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import FeeManagementLayout from '@/layouts/FeeManagementLayout';
import { Student } from '@/types/fee-management';
import { Head } from '@inertiajs/react';
import React from 'react';

import { ReportsShowPageProps } from '@/types/fee-management';
import { ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ReportsShow: React.FC<ReportsShowPageProps> = ({
    classroom,
    students,
}) => {
    const getStatusBadge = (
        status: 'paid' | 'partial' | 'pending',
        isFullyPaid: boolean,
    ) => {
        if (isFullyPaid) {
            return <Badge variant="default">PAID</Badge>;
        }
        const variants = {
            paid: 'default' as const,
            partial: 'secondary' as const,
            pending: 'destructive' as const,
        };

        return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
    };

    const classSummary = {
        totalStudents: students.length,
        paidStudents: students.filter((s) => s.is_fully_paid).length,
        pendingStudents: students.filter((s) => !s.is_fully_paid).length,
        totalFees: students.reduce(
            (sum, student) => sum + parseFloat(student.total_fee.toString()),
            0,
        ),
        paidFees: students.reduce(
            (sum, student) => sum + parseFloat(student.paid_amount.toString()),
            0,
        ),
        pendingFees: students.reduce(
            (sum, student) =>
                sum + parseFloat(student.pending_amount.toString()),
            0,
        ),
        paymentProgress: 0,
    };

    classSummary.paymentProgress =
        classSummary.totalFees > 0
            ? (classSummary.paidFees / classSummary.totalFees) * 100
            : 0;

    return (
        <FeeManagementLayout>
            <Head title={`Fee Report - ${classroom.name}`} />

            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <a href="/fee-management/reports">
                            <ArrowLeft className="h-4 w-4" />
                        </a>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            {classroom.name} - Fee Details
                        </h1>
                        <p className="text-gray-600">
                            Student-wise fee breakdown
                        </p>
                    </div>
                </div>

                {/* Class Summary */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center text-2xl font-bold">
                                {classSummary.totalStudents}
                            </div>
                            <div className="text-center text-sm text-gray-500">
                                Total Students
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center text-2xl font-bold text-green-600">
                                {classSummary.paidStudents}
                            </div>
                            <div className="text-center text-sm text-gray-500">
                                Paid Students
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center text-2xl font-bold text-red-600">
                                {classSummary.pendingStudents}
                            </div>
                            <div className="text-center text-sm text-gray-500">
                                Pending Students
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center text-2xl font-bold">
                                {classSummary.paymentProgress.toFixed(1)}%
                            </div>
                            <div className="text-center text-sm text-gray-500">
                                Collection Rate
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Student Details Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Student Fee Details</CardTitle>
                        <CardDescription>
                            Individual student fee payment status for{' '}
                            {classroom.name}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Total Fee</TableHead>
                                    <TableHead>Amount Paid</TableHead>
                                    <TableHead>Pending Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Payment</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.map((student: Student) => (
                                    <TableRow
                                        key={student.id}
                                        className={
                                            !student.is_fully_paid
                                                ? 'bg-red-50'
                                                : ''
                                        }
                                    >
                                        <TableCell className="font-medium">
                                            {student.name}
                                        </TableCell>
                                        <TableCell>
                                            ₹{student.total_fee}
                                        </TableCell>
                                        <TableCell className="text-green-600">
                                            ₹{student.paid_amount}
                                        </TableCell>
                                        <TableCell
                                            className={
                                                student.pending_amount > 0
                                                    ? 'font-medium text-red-600'
                                                    : ''
                                            }
                                        >
                                            ₹{student.pending_amount}
                                        </TableCell>
                                        <TableCell>
                                            {getStatusBadge(
                                                student.payment_status,
                                                student.is_fully_paid,
                                            )}
                                        </TableCell>
                                        <TableCell className="text-sm text-gray-500">
                                            {student.last_payment_date}
                                        </TableCell>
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

export default ReportsShow;
