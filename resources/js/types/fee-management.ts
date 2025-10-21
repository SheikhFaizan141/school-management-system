export interface Classroom {
  id: number;
  name: string;
  students_count?: number;
  total_students?: number;
  paid_students?: number;
  pending_students?: number;
  total_fees?: number;
  paid_fees?: number;
  pending_fees?: number;
  payment_progress?: number;
}

export interface Student {
  id: number;
  name: string;
  classroom_id: number;
  classroom_name: string;
  total_fee: number;
  paid_amount: number;
  pending_amount: number;
  payment_status: 'paid' | 'partial' | 'pending';
  is_fully_paid: boolean;
  last_payment_date?: string;
}

export interface FeePayment {
  id: number;
  student_id: number;
  student_name: string;
  classroom_name: string;
  amount_paid: number;
  payment_date: string;
  formatted_date: string;
}

export interface ClassroomSummary {
  id: number;
  name: string;
  total_students: number;
  paid_students: number;
  pending_students: number;
  total_fees: number;
  paid_fees: number;
  pending_fees: number;
  payment_progress: number;
}

export interface OverallSummary {
  total_students: number;
  paid_students: number;
  pending_students: number;
  total_fees: number;
  paid_fees: number;
  pending_fees: number;
  payment_progress: number;
}

// Page Props
export interface ClassesPageProps {
  classrooms: Classroom[];
}

export interface StudentsPageProps {
  students: Student[];
  classrooms: Classroom[];
}

export interface PaymentsPageProps {
  payments: FeePayment[];
  students: Student[];
}

export interface ReportsIndexPageProps {
  classrooms: ClassroomSummary[];
  overallSummary: OverallSummary;
}

export interface ReportsShowPageProps {
  classroom: Classroom;
  students: Student[];
}