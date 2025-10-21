import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import FeeManagementLayout from '@/layouts/FeeManagementLayout';

import { ReportsIndexPageProps, ClassroomSummary } from '@/types/fee-management';
import { Head, Link } from '@inertiajs/react';

const ReportsIndex: React.FC<ReportsIndexPageProps> = ({ classrooms, overallSummary }) => {
  const getProgressColor = (percentage: number): string => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Icon components (replace with actual icons from your icon library)
  const Users = ({ className }: { className?: string }) => <div className={className}>👥</div>;
  const IndianRupee = ({ className }: { className?: string }) => <div className={className}>₹</div>;
  const TrendingUp = ({ className }: { className?: string }) => <div className={className}>📈</div>;

  return (
    <FeeManagementLayout>
      <Head title="Fee Reports" />

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fee Reports Dashboard</h1>
          <p className="text-gray-600">Overview of fee collection across all classes</p>
        </div>

        {/* Overall Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overallSummary.total_students}</div>
              <div className="flex space-x-2 text-xs text-muted-foreground mt-1">
                <span className="text-green-600">{overallSummary.paid_students} paid</span>
                <span className="text-red-600">{overallSummary.pending_students} pending</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{overallSummary.total_fees}</div>
              <div className="flex space-x-2 text-xs text-muted-foreground mt-1">
                <span className="text-green-600">₹{overallSummary.paid_fees} collected</span>
                <span className="text-red-600">₹{overallSummary.pending_fees} pending</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overallSummary.payment_progress}%</div>
              <Progress
                value={overallSummary.payment_progress} 
                className={`mt-2 ${getProgressColor(overallSummary.payment_progress)}`}
              />
            </CardContent>
          </Card>
        </div>

        {/* Class-wise Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Class-wise Fee Summary</CardTitle>
            <CardDescription>
              Detailed breakdown of fee collection by class
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class Name</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Total Fees</TableHead>
                  <TableHead>Collected</TableHead>
                  <TableHead>Pending</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classrooms.map((classroom: ClassroomSummary) => (
                  <TableRow key={classroom.id}>
                    <TableCell className="font-medium">{classroom.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span>{classroom.total_students}</span>
                        <div className="flex space-x-1">
                          <Badge variant="default" className="text-xs">
                            {classroom.paid_students} paid
                          </Badge>
                          <Badge variant="destructive" className="text-xs">
                            {classroom.pending_students} pending
                          </Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>₹{classroom.total_fees}</TableCell>
                    <TableCell className="text-green-600">₹{classroom.paid_fees}</TableCell>
                    <TableCell className="text-red-600">₹{classroom.pending_fees}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress 
                          value={classroom.payment_progress} 
                          className={getProgressColor(classroom.payment_progress)}
                        />
                        <div className="text-xs text-gray-500">
                          {classroom.payment_progress}%
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/fee-management/reports/${classroom.id}`}>
                          View Details
                        </Link>
                      </Button>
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

export default ReportsIndex;