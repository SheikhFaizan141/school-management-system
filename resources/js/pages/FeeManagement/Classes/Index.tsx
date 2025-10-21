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
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import FeeManagementLayout from '@/layouts/FeeManagementLayout';
import { ClassesPageProps, Classroom } from '@/types/fee-management';
import { Head, router, useForm } from '@inertiajs/react';
import React, { useState } from 'react';

interface ClassroomFormData {
    name: string;
}

const ClassesIndex: React.FC<ClassesPageProps> = ({ classrooms }) => {
    const [editingClass, setEditingClass] = useState<Classroom | null>(null);
    const [isCreateDialogOpen, setIsCreateDialogOpen] =
        useState<boolean>(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);

    const {
        data: createData,
        setData: setCreateData,
        post: createClass,
        processing: creating,
        errors: createErrors,
    } = useForm<ClassroomFormData>({
        name: '',
    });

    const {
        data: editData,
        setData: setEditData,
        put: updateClass,
        processing: updating,
        errors: editErrors,
    } = useForm<ClassroomFormData>({
        name: '',
    });

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createClass('/fee-management/classes', {
            onSuccess: () => {
                setIsCreateDialogOpen(false);
                setCreateData('name', '');
            },
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingClass) return;

        updateClass(`/fee-management/classes/${editingClass.id}`, {
            onSuccess: () => {
                setIsEditDialogOpen(false);
                setEditingClass(null);
                setEditData('name', '');
            },
        });
    };

    const openEditDialog = (classroom: Classroom) => {
        setEditingClass(classroom);
        setEditData('name', classroom.name);
        setIsEditDialogOpen(true);
    };

    const handleDeleteClass = (classroomId: number) => {
        if (confirm('Are you sure you want to delete this class?')) {
            router.delete(`/fee-management/classes/${classroomId}`);
        }
    };

    return (
        <FeeManagementLayout>
            <Head title="Class Management" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Class Management
                        </h1>
                        <p className="text-gray-600">
                            Manage classes and student groups
                        </p>
                    </div>

                    <Dialog
                        open={isCreateDialogOpen}
                        onOpenChange={setIsCreateDialogOpen}
                    >
                        <DialogTrigger asChild>
                            <Button>Add New Class</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Create New Class</DialogTitle>
                                <DialogDescription>
                                    Add a new class to the system.
                                </DialogDescription>
                            </DialogHeader>
                            <form
                                onSubmit={handleCreateSubmit}
                                className="space-y-4"
                            >
                                <div>
                                    <Label htmlFor="name">Class Name</Label>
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
                                        placeholder="e.g., Grade 1"
                                        required
                                    />
                                    {createErrors.name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {createErrors.name}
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
                                            : 'Create Class'}
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Classes</CardTitle>
                        <CardDescription>
                            List of all classes in the system
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Class Name</TableHead>
                                    <TableHead>Students</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {classrooms.map((classroom) => (
                                    <TableRow key={classroom.id}>
                                        <TableCell className="font-medium">
                                            {classroom.name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="secondary">
                                                {classroom.students_count}{' '}
                                                students
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex space-x-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        openEditDialog(
                                                            classroom,
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDeleteClass(
                                                            classroom.id,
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
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen} >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Class</DialogTitle>
                        <DialogDescription>
                            Update class information.
                        </DialogDescription>
                    </DialogHeader>
                    {editingClass && (
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="edit-name">Class Name</Label>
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
                            <div className="flex justify-end space-x-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsEditDialogOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={updating}>
                                    {updating ? 'Updating...' : 'Update Class'}
                                </Button>
                            </div>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </FeeManagementLayout>
    );
};

export default ClassesIndex;
