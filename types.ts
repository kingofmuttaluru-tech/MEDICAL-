
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  LAB_TECH = 'LAB_TECH',
  BILLING = 'BILLING',
  PHARMACIST = 'PHARMACIST'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export type DosageForm = 'Tablet' | 'Capsule' | 'Injection' | 'Syrup' | 'Ointment' | 'Surgical' | 'Drops';

export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  strength: string;
  dosageForm: DosageForm;
  packSize: string;
  hsnCode: string;
  mrp: number;
  salePrice: number;
  gstPercent: number;
  schedule: 'OTC' | 'H' | 'H1' | 'X';
  therapeuticClass?: string;
}

export interface StockBatch {
  id: string;
  medicineId: string;
  batchNumber: string;
  expiryDate: string;
  purchasePrice: number;
  currentQuantity: number;
  location: string;
}

export interface PharmacySaleItem {
  medicineId: string;
  batchNumber: string;
  quantity: number;
  price: number;
  gstAmount: number;
  total: number;
}

export interface PharmacyBill {
  id: string;
  patientUhid?: string;
  customerName: string;
  items: PharmacySaleItem[];
  subTotal: number;
  gstTotal: number;
  discount: number;
  grandTotal: number;
  timestamp: string;
  paymentMode: 'Cash' | 'UPI' | 'Card' | 'IPD_Charge';
}

export interface Patient {
  uhid: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  address: string;
  aadhaar?: string;
  type: 'OPD' | 'IPD';
  admissionDate: string;
  doctorName: string;
  wardInfo?: {
    ward: string;
    room: string;
    bed: string;
  };
}

export interface VitalsRecord {
  id: string;
  patientUhid: string;
  temp: number;
  pulse: number;
  bpSystolic: number;
  bpDiastolic: number;
  respiratoryRate: number;
  spo2: number;
  weight: number;
  height: number;
  bmi: number;
  recordedBy: string;
  timestamp: string;
}

export interface LabTest {
  id: string;
  patientUhid: string;
  testName: string;
  department: 'Hematology' | 'Biochemistry' | 'Microbiology' | 'Pathology';
  sampleType: string;
  referenceRange: string;
  observedValue: string;
  units: string;
  method: string;
  status: 'Normal' | 'Abnormal';
  pathologist: string;
  reportDate: string;
}

export interface Medication {
  id: string;
  patientUhid: string;
  drugName: string;
  dose: string;
  route: string;
  frequency: string;
  duration: string;
  startDate: string;
  stopDate?: string;
  doctorNotes?: string;
  status: 'Active' | 'Dispensed' | 'Completed';
  administrations: {
    time: string;
    nurseSignature: string;
    remarks: string;
  }[];
}

export interface BillItem {
  id: string;
  head: string;
  amount: number;
}

export interface Bill {
  patientUhid: string;
  items: BillItem[];
  gstRate: number;
  discount: number;
  paidAmount: number;
}
