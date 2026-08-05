export type NavPage = 
  | 'home' 
  | 'services' 
  | 'tests' 
  | 'about' 
  | 'contact' 
  | 'booking-confirmed' 
  | 'my-appointments' 
  | 'test-results';

export interface Appointment {
  id: string;
  referenceNo: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  serviceName: string;
  category: 'radiology' | 'pathology' | 'cardiology' | 'wellness';
  date: string;
  timeSlot: string;
  location: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  prepInstructions: string[];
}

export interface MetricItem {
  parameter: string;
  result: string;
  unit: string;
  normalRange: string;
  status: 'Normal' | 'Low' | 'High';
}

export interface TestResult {
  id: string;
  testName: string;
  category: string;
  date: string;
  patientName: string;
  patientAge: string;
  patientGender: string;
  referenceNo: string;
  doctorName: string;
  labRefNo: string;
  status: 'Ready' | 'Processing' | 'Pending';
  metrics: MetricItem[];
  pathologistNotes: string;
}

export interface DiagnosticTestItem {
  id: string;
  title: string;
  category: 'Radiology' | 'Pathology' | 'Cardiology' | 'Health Packages';
  price: number;
  originalPrice?: number;
  turnAroundTime: string;
  sampleType?: string;
  fastingRequired: boolean;
  preparation: string;
  description: string;
  includedTestsCount?: number;
}

export interface Specialist {
  id: string;
  name: string;
  title: string;
  qualification: string;
  experience: string;
  photoUrl: string;
  specialties: string[];
}
