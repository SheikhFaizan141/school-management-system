import { Head, router, useForm } from '@inertiajs/react';
import React, { useState } from 'react';

import { Badge } from '@/components/ui/badge';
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
import { Classroom, Student, StudentsPageProps } from '@/types/fee-management';
import { Label } from '@/components/ui/label';


interface StudentFormData {
    name: string;
    classroom_id: string;
    total_fee: string;
}

const StudentsIndex: React.FC<StudentsPageProps> = ({
    students,
    classrooms,
}) => {
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [isCreateDialogOpen, setIsCreateDialogOpen] =
        useState<boolean>(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);

    const {
        data: createData,
        setData: setCreateData,
        post: createStudent,
        processing: creating,
        errors: createErrors,
        reset: resetCreateForm,
    } = useForm<StudentFormData>({
        name: '',
        classroom_id: '',
        total_fee: '',
    });

    const {
        data: editData,
        setData: setEditData,
        put: updateStudent,
        processing: updating,
        errors: editErrors,
        reset: resetEditForm,
    } = useForm<StudentFormData>({
        name: '',
        classroom_id: '',
        total_fee: '',
    });

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createStudent('/fee-management/students', {
            onSuccess: () => {
                setIsCreateDialogOpen(false);
                resetCreateForm();
            },
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingStudent) return;

        updateStudent(`/fee-management/students/${editingStudent.id}`, {
            onSuccess: () => {
                setIsEditDialogOpen(false);
                setEditingStudent(null);
                resetEditForm();
            },
        });
    };

    const openEditDialog = (student: Student) => {
        setEditingStudent(student);
        setEditData({
            name: student.name,
            classroom_id: student.classroom_id.toString(),
            total_fee: student.total_fee.toString(),
        });
        setIsEditDialogOpen(true);
    };

    const handleDeleteStudent = (studentId: number) => {
        if (confirm('Are you sure you want to delete this student?')) {
            router.delete(`/fee-management/students/${studentId}`);
        }
    };

    const getStatusBadge = (status: 'paid' | 'partial' | 'pending') => {
        const variants = {
            paid: 'default' as const,
            partial: 'secondary' as const,
            pending: 'destructive' as const,
        };
        return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
    };

    return (
        <FeeManagementLayout>
            <Head title="Student Management" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Student Management
                        </h1>
                        <p className="text-gray-600">
                            Manage students and their fee information
                        </p>
                    </div>

                    <Dialog
                        open={isCreateDialogOpen}
                        onOpenChange={setIsCreateDialogOpen}
                    >
                        <DialogTrigger asChild>
                            <Button>Add New Student</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Create New Student</DialogTitle>
                                <DialogDescription>
                                    Add a new student to the system.
                                </DialogDescription>
                            </DialogHeader>
                            <form
                                onSubmit={handleCreateSubmit}
                                className="space-y-4"
                            >
                                <div>
                                    <Label htmlFor="name">Student Name</Label>
                                    <Input
                                        id="name"
                                        value={createData.name}
                                        onChange={(
                                            e: React.ChangeEvent<HTMLInputElement>,
                                        ) =>
                                            setCreateData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter student name"
                                        required
                                    />
                                    {createErrors.name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {createErrors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="classroom_id">Class</Label>
                                    <Select
                                        value={createData.classroom_id}
                                        onValueChange={(value: string) =>
                                            setCreateData('classroom_id', value)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a class" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {classrooms.map(
                                                (classroom: Classroom) => (
                                                    <SelectItem
                                                        key={classroom.id}
                                                        value={classroom.id.toString()}
                                                    >
                                                        {classroom.name}
                                                    </SelectItem>
                                                ),
                                            )}
                                        </SelectContent>
                                    </Select>
                                    {createErrors.classroom_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {createErrors.classroom_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="total_fee">
                                        Total Fee (₹)
                                    </Label>
                                    <Input
                                        id="total_fee"
                                        type="number"
                                        step="0.01"
                                        value={createData.total_fee}
                                        onChange={(
                                            e: React.ChangeEvent<HTMLInputElement>,
                                        ) =>
                                            setCreateData(
                                                'total_fee',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter total fee amount"
                                        required
                                    />
                                    {createErrors.total_fee && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {createErrors.total_fee}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end space-x-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            setIsCreateDialogOpen(false)
                                        }
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit" disabled={creating}>
                                        {creating
                                            ? 'Creating...'
                                            : 'Create Student'}
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Students</CardTitle>
                        <CardDescription>
                            List of all students with their fee status
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Class</TableHead>
                                    <TableHead>Total Fee</TableHead>
                                    <TableHead>Paid</TableHead>
                                    <TableHead>Pending</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.map((student: Student) => (
                                    <TableRow key={student.id}>
                                        <TableCell className="font-medium">
                                            {student.name}
                                        </TableCell>
                                        <TableCell>
                                            {student.classroom_name}
                                        </TableCell>
                                        <TableCell>
                                            ₹{student.total_fee}
                                        </TableCell>
                                        <TableCell>
                                            ₹{student.paid_amount}
                                        </TableCell>
                                        <TableCell>
                                            <span
                                                className={
                                                    student.pending_amount > 0
                                                        ? 'font-medium text-red-600'
                                                        : ''
                                                }
                                            >
                                                ₹{student.pending_amount}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            {getStatusBadge(
                                                student.payment_status,
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex space-x-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        openEditDialog(student)
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDeleteStudent(
                                                            student.id,
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Edit Dialog */}
            <Dialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Student</DialogTitle>
                        <DialogDescription>
                            Update student information.
                        </DialogDescription>
                    </DialogHeader>
                    {editingStudent && (
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="edit-name">Student Name</Label>
                                <Input
                                    id="edit-name"
                                    value={editData.name}
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>,
                                    ) => setEditData('name', e.target.value)}
                                    required
                                />
                                {editErrors.name && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {editErrors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="edit-classroom_id">Class</Label>
                                <Select
                                    value={editData.classroom_id}
                                    onValueChange={(value: string) =>
                                        setEditData('classroom_id', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {classrooms.map(
                                            (classroom: Classroom) => (
                                                <SelectItem
                                                    key={classroom.id}
                                                    value={classroom.id.toString()}
                                                >
                                                    {classroom.name}
                                                </SelectItem>
                                            ),
                                        )}
                                    </SelectContent>
                                </Select>
                                {editErrors.classroom_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {editErrors.classroom_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="edit-total_fee">
                                    Total Fee (₹)
                                </Label>
                                <Input
                                    id="edit-total_fee"
                                    type="number"
                                    step="0.01"
                                    value={editData.total_fee}
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>,
                                    ) =>
                                        setEditData('total_fee', e.target.value)
                                    }
                                    required
                                />
                                {editErrors.total_fee && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {editErrors.total_fee}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end space-x-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsEditDialogOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={updating}>
                                    {updating
                                        ? 'Updating...'
                                        : 'Update Student'}
                                </Button>
                            </div>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </FeeManagementLayout>
    );
};

export default StudentsIndex;
