
import { useState } from 'react';
import { Patient, VitalsRecord, LabTest, Medication, Bill, User, UserRole, Medicine, StockBatch, PharmacyBill } from './types';

// Extracting representative data from the provided document to simulate the 1000+ brand master
const GENERATE_MEDICINES = (): Medicine[] => {
  const generics = [
    { name: 'Paracetamol', str: '650 mg', form: 'Tablet', gst: 12, sch: 'OTC', hsn: '300450' },
    { name: 'Azithromycin', str: '500 mg', form: 'Tablet', gst: 12, sch: 'H', hsn: '300420' },
    { name: 'Pantoprazole', str: '40 mg', form: 'Tablet', gst: 12, sch: 'H', hsn: '300490' },
    { name: 'Amoxicillin', str: '500 mg', form: 'Capsule', gst: 12, sch: 'H', hsn: '300420' },
    { name: 'Metformin', str: '500 mg', form: 'Tablet', gst: 12, sch: 'H', hsn: '300450' },
    { name: 'Atorvastatin', str: '10 mg', form: 'Tablet', gst: 12, sch: 'H', hsn: '300450' },
    { name: 'Insulin Human', str: '40 IU/ml', form: 'Injection', gst: 5, sch: 'H', hsn: '300431' },
    { name: 'Ceftriaxone', str: '1 g', form: 'Injection', gst: 12, sch: 'H1', hsn: '300420' },
    { name: 'Levothyroxine', str: '50 mcg', form: 'Tablet', gst: 5, sch: 'H', hsn: '300490' },
    { name: 'Diclofenac', str: '50 mg', form: 'Tablet', gst: 12, sch: 'H', hsn: '300450' },
  ];

  const medicines: Medicine[] = [];
  // Generating Brand 1 to Brand 50 for each generic to show scale
  generics.forEach((gen, idx) => {
    for (let i = 1; i <= 50; i++) {
      medicines.push({
        id: `med-${idx}-${i}`,
        brandName: `${gen.name} Brand ${i}`,
        genericName: gen.name,
        manufacturer: 'Cipla Ltd.',
        strength: gen.str,
        dosageForm: gen.form as any,
        packSize: '10 Units',
        hsnCode: gen.hsn,
        mrp: 20 + i, // Incremental MRP as per doc
        salePrice: Math.floor((20 + i) * 0.9), // 10% Hospital Discount
        gstPercent: gen.gst,
        schedule: gen.sch as any
      });
    }
  });
  return medicines;
};

const MEDICINE_MASTER = GENERATE_MEDICINES();

const INITIAL_BATCHES: StockBatch[] = [
  { id: 'b1', medicineId: 'med-0-1', batchNumber: 'PR24001', expiryDate: '2025-04-15', purchasePrice: 12, currentQuantity: 500, location: 'Rack A1' },
  { id: 'b2', medicineId: 'med-1-5', batchNumber: 'AZ99X2', expiryDate: '2025-05-10', purchasePrice: 85, currentQuantity: 20, location: 'Rack B2' },
  { id: 'b3', medicineId: 'med-6-1', batchNumber: 'IN-777', expiryDate: '2024-06-01', purchasePrice: 150, currentQuantity: 10, location: 'Cold Storage 1' },
  { id: 'b4', medicineId: 'med-2-10', batchNumber: 'PAN-B4', expiryDate: '2026-12-01', purchasePrice: 45, currentQuantity: 100, location: 'Rack C1' },
];

export const useHMSStore = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [vitals, setVitals] = useState<VitalsRecord[]>([]);
  const [labTests, setLabTests] = useState<LabTest[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [bills, setBills] = useState<Record<string, Bill>>({});
  
  const [medicines, setMedicines] = useState<Medicine[]>(MEDICINE_MASTER);
  const [batches, setBatches] = useState<StockBatch[]>(INITIAL_BATCHES);
  const [pharmacyBills, setPharmacyBills] = useState<PharmacyBill[]>([]);
  
  const [currentUser, setCurrentUser] = useState<User>({ id: 'u1', name: 'Admin User', role: UserRole.ADMIN });

  const addPatient = (p: Patient) => setPatients(prev => [...prev, p]);
  const addVitals = (v: VitalsRecord) => setVitals(prev => [...prev, v]);
  const addLabTest = (t: LabTest) => setLabTests(prev => [...prev, t]);
  const addMedication = (m: Medication) => setMedications(prev => [...prev, m]);
  const updateBill = (uhid: string, b: Bill) => setBills(prev => ({ ...prev, [uhid]: b }));
  
  const addStock = (batch: StockBatch) => setBatches(prev => [...prev, batch]);
  const processSale = (bill: PharmacyBill) => {
    setPharmacyBills(prev => [...prev, bill]);
  };

  return {
    patients, vitals, labTests, medications, bills, 
    medicines, batches, pharmacyBills,
    currentUser,
    addPatient, addVitals, addLabTest, addMedication, updateBill, 
    addStock, processSale, setCurrentUser
  };
};
