-- Drop existing tables if they exist
DROP TABLE IF EXISTS prescriptions CASCADE;
DROP TABLE IF EXISTS lab_results CASCADE;
DROP TABLE IF EXISTS medical_records CASCADE;
DROP TABLE IF EXISTS billing CASCADE;
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS patients CASCADE;
DROP TABLE IF EXISTS doctors CASCADE;
DROP TABLE IF EXISTS staff CASCADE;
DROP TABLE IF EXISTS rooms CASCADE;
DROP TABLE IF EXISTS departments CASCADE;
DROP TABLE IF EXISTS medications CASCADE;
DROP TABLE IF EXISTS insurance_providers CASCADE;

-- Create Departments Table
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    phone VARCHAR(20),
    location VARCHAR(100),
    head_doctor VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Doctors Table
CREATE TABLE doctors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    license_number VARCHAR(50) UNIQUE,
    phone VARCHAR(20),
    email VARCHAR(100),
    location VARCHAR(100),
    consultation_fee DECIMAL(10, 2),
    experience_years INTEGER,
    rating DECIMAL(3, 2) DEFAULT 4.50,
    available BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Doctor Availability Table
CREATE TABLE doctor_availability (
    id SERIAL PRIMARY KEY,
    doctor_id INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
    available_date DATE NOT NULL,
    available_time TIME NOT NULL,
    is_booked BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Insurance Providers Table
CREATE TABLE insurance_providers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    policy_types TEXT[],
    contact_phone VARCHAR(20),
    contact_email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Patients Table
CREATE TABLE patients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(20),
    blood_group VARCHAR(5),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    emergency_contact VARCHAR(20),
    insurance_provider_id INTEGER REFERENCES insurance_providers(id),
    insurance_policy_number VARCHAR(50),
    allergies TEXT,
    chronic_conditions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Appointments Table
CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    appointment_id VARCHAR(50) UNIQUE NOT NULL,
    confirmation_code VARCHAR(20) UNIQUE,
    patient_id INTEGER REFERENCES patients(id),
    doctor_id INTEGER REFERENCES doctors(id),
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    reason_for_visit TEXT,
    status VARCHAR(20) DEFAULT 'scheduled',
    urgency_level VARCHAR(20) DEFAULT 'routine',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Medical Records Table
CREATE TABLE medical_records (
    id SERIAL PRIMARY KEY,
    record_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INTEGER REFERENCES patients(id),
    doctor_id INTEGER REFERENCES doctors(id),
    appointment_id INTEGER REFERENCES appointments(id),
    diagnosis TEXT,
    symptoms TEXT,
    treatment_plan TEXT,
    notes TEXT,
    visit_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Medications Table
CREATE TABLE medications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    generic_name VARCHAR(100),
    description TEXT,
    dosage_forms TEXT[],
    manufacturer VARCHAR(100),
    price_per_unit DECIMAL(10, 2),
    stock_quantity INTEGER DEFAULT 0,
    requires_prescription BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Prescriptions Table
CREATE TABLE prescriptions (
    id SERIAL PRIMARY KEY,
    prescription_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INTEGER REFERENCES patients(id),
    doctor_id INTEGER REFERENCES doctors(id),
    medication_id INTEGER REFERENCES medications(id),
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    duration VARCHAR(50),
    instructions TEXT,
    refills_allowed INTEGER DEFAULT 0,
    prescribed_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Lab Results Table
CREATE TABLE lab_results (
    id SERIAL PRIMARY KEY,
    result_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INTEGER REFERENCES patients(id),
    doctor_id INTEGER REFERENCES doctors(id),
    test_name VARCHAR(100) NOT NULL,
    test_type VARCHAR(50),
    result_value TEXT,
    unit VARCHAR(20),
    reference_range VARCHAR(50),
    status VARCHAR(20) DEFAULT 'pending',
    test_date DATE NOT NULL,
    result_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Rooms Table
CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    room_number VARCHAR(20) UNIQUE NOT NULL,
    room_type VARCHAR(50) NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    floor INTEGER,
    capacity INTEGER DEFAULT 1,
    status VARCHAR(20) DEFAULT 'available',
    daily_rate DECIMAL(10, 2),
    features TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Staff Table
CREATE TABLE staff (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    phone VARCHAR(20),
    email VARCHAR(100),
    shift VARCHAR(20),
    employee_id VARCHAR(50) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Billing Table
CREATE TABLE billing (
    id SERIAL PRIMARY KEY,
    bill_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INTEGER REFERENCES patients(id),
    appointment_id INTEGER REFERENCES appointments(id),
    total_amount DECIMAL(10, 2) NOT NULL,
    paid_amount DECIMAL(10, 2) DEFAULT 0,
    insurance_covered DECIMAL(10, 2) DEFAULT 0,
    payment_status VARCHAR(20) DEFAULT 'pending',
    payment_method VARCHAR(50),
    bill_date DATE NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Data

-- Departments
INSERT INTO departments (name, description, phone, location, head_doctor) VALUES
('Cardiology', 'Heart and cardiovascular system care', '555-0101', 'Building A, Floor 3', 'Dr. Lisa Rodriguez'),
('Orthopedics', 'Bone, joint, and muscle treatment', '555-0102', 'Building B, Floor 2', 'Dr. James Wilson'),
('Dermatology', 'Skin, hair, and nail care', '555-0103', 'Building A, Floor 1', 'Dr. Emily Brown'),
('Internal Medicine', 'General adult health care', '555-0104', 'Building C, Floor 1', 'Dr. Michael Chen'),
('Family Medicine', 'Comprehensive family health care', '555-0105', 'Building A, Floor 2', 'Dr. Sarah Johnson'),
('Pediatrics', 'Child and adolescent health care', '555-0106', 'Building C, Floor 2', 'Dr. Amanda White'),
('Neurology', 'Brain and nervous system care', '555-0107', 'Building B, Floor 3', 'Dr. Robert Lee'),
('Emergency', '24/7 Emergency medical services', '555-0108', 'Building D, Floor 1', 'Dr. Jennifer Martinez'),
('Radiology', 'Medical imaging and diagnostics', '555-0109', 'Building B, Floor 1', 'Dr. David Kim'),
('Laboratory', 'Medical testing and analysis', '555-0110', 'Building C, Floor 3', 'Dr. Patricia Garcia');

-- Insurance Providers
INSERT INTO insurance_providers (name, policy_types, contact_phone, contact_email) VALUES
('BlueCross BlueShield', ARRAY['PPO', 'HMO', 'Medicare'], '555-1001', 'support@bcbs.com'),
('Aetna Health', ARRAY['PPO', 'HMO', 'Medicaid'], '555-1002', 'care@aetna.com'),
('United Healthcare', ARRAY['PPO', 'EPO', 'Medicare'], '555-1003', 'help@uhc.com'),
('Cigna', ARRAY['PPO', 'HMO'], '555-1004', 'support@cigna.com'),
('Humana', ARRAY['HMO', 'Medicare', 'Medicaid'], '555-1005', 'care@humana.com');

-- Doctors
INSERT INTO doctors (name, specialty, department_id, license_number, phone, email, location, consultation_fee, experience_years, rating) VALUES
('Dr. Sarah Johnson', 'Family Medicine', 5, 'MD-001', '555-2001', 'sjohnson@hospital.com', 'Main Campus', 150.00, 12, 4.8),
('Dr. Michael Chen', 'Internal Medicine', 4, 'MD-002', '555-2002', 'mchen@hospital.com', 'Main Campus', 175.00, 15, 4.9),
('Dr. Lisa Rodriguez', 'Cardiology', 1, 'MD-003', '555-2003', 'lrodriguez@hospital.com', 'Downtown Branch', 250.00, 18, 4.9),
('Dr. James Wilson', 'Orthopedics', 2, 'MD-004', '555-2004', 'jwilson@hospital.com', 'North Location', 225.00, 20, 4.7),
('Dr. Emily Brown', 'Dermatology', 3, 'MD-005', '555-2005', 'ebrown@hospital.com', 'Main Campus', 180.00, 10, 4.8),
('Dr. Amanda White', 'Pediatrics', 6, 'MD-006', '555-2006', 'awhite@hospital.com', 'Main Campus', 140.00, 8, 4.9),
('Dr. Robert Lee', 'Neurology', 7, 'MD-007', '555-2007', 'rlee@hospital.com', 'Downtown Branch', 275.00, 22, 4.8),
('Dr. Jennifer Martinez', 'Emergency Medicine', 8, 'MD-008', '555-2008', 'jmartinez@hospital.com', 'Main Campus', 200.00, 14, 4.7),
('Dr. David Kim', 'Radiology', 9, 'MD-009', '555-2009', 'dkim@hospital.com', 'North Location', 200.00, 16, 4.6),
('Dr. Patricia Garcia', 'Pathology', 10, 'MD-010', '555-2010', 'pgarcia@hospital.com', 'Main Campus', 180.00, 13, 4.8);

-- Doctor Availability (next 7 days)
INSERT INTO doctor_availability (doctor_id, available_date, available_time) VALUES
-- Dr. Sarah Johnson
(1, CURRENT_DATE, '09:00'), (1, CURRENT_DATE, '10:00'), (1, CURRENT_DATE, '14:00'), (1, CURRENT_DATE, '15:00'),
(1, CURRENT_DATE + 1, '09:00'), (1, CURRENT_DATE + 1, '11:00'), (1, CURRENT_DATE + 1, '14:00'),
(1, CURRENT_DATE + 2, '10:00'), (1, CURRENT_DATE + 2, '15:00'), (1, CURRENT_DATE + 2, '16:00'),
-- Dr. Michael Chen
(2, CURRENT_DATE, '11:00'), (2, CURRENT_DATE, '14:00'), (2, CURRENT_DATE, '16:00'),
(2, CURRENT_DATE + 1, '09:00'), (2, CURRENT_DATE + 1, '13:00'), (2, CURRENT_DATE + 1, '15:00'),
(2, CURRENT_DATE + 3, '10:00'), (2, CURRENT_DATE + 3, '14:00'),
-- Dr. Lisa Rodriguez
(3, CURRENT_DATE, '08:00'), (3, CURRENT_DATE, '11:00'), (3, CURRENT_DATE, '15:00'),
(3, CURRENT_DATE + 1, '09:00'), (3, CURRENT_DATE + 1, '14:00'), (3, CURRENT_DATE + 1, '16:00'),
(3, CURRENT_DATE + 2, '08:00'), (3, CURRENT_DATE + 2, '13:00'),
-- Dr. James Wilson
(4, CURRENT_DATE, '13:00'), (4, CURRENT_DATE, '15:00'),
(4, CURRENT_DATE + 1, '10:00'), (4, CURRENT_DATE + 1, '14:00'), (4, CURRENT_DATE + 1, '16:00'),
(4, CURRENT_DATE + 2, '09:00'), (4, CURRENT_DATE + 2, '11:00'),
-- Dr. Emily Brown
(5, CURRENT_DATE + 1, '09:00'), (5, CURRENT_DATE + 1, '13:00'), (5, CURRENT_DATE + 1, '15:00'),
(5, CURRENT_DATE + 2, '10:00'), (5, CURRENT_DATE + 2, '14:00'), (5, CURRENT_DATE + 2, '16:00'),
(5, CURRENT_DATE + 3, '11:00'), (5, CURRENT_DATE + 3, '15:00');

-- Patients
INSERT INTO patients (name, date_of_birth, gender, blood_group, phone, email, address, emergency_contact, insurance_provider_id, insurance_policy_number, allergies, chronic_conditions) VALUES
('John Smith', '1985-05-15', 'Male', 'O+', '555-3001', 'jsmith@email.com', '123 Main St, City', '555-3999', 1, 'BCBS-12345', 'Penicillin', 'Hypertension'),
('Mary Johnson', '1990-08-22', 'Female', 'A+', '555-3002', 'mjohnson@email.com', '456 Oak Ave, City', '555-3998', 2, 'AETNA-67890', 'None', 'None'),
('Robert Williams', '1975-03-10', 'Male', 'B+', '555-3003', 'rwilliams@email.com', '789 Pine Rd, City', '555-3997', 3, 'UHC-11223', 'Sulfa drugs', 'Diabetes Type 2'),
('Jennifer Davis', '1988-11-30', 'Female', 'AB+', '555-3004', 'jdavis@email.com', '321 Elm St, City', '555-3996', 1, 'BCBS-44556', 'Latex', 'Asthma'),
('Michael Brown', '1995-07-18', 'Male', 'O-', '555-3005', 'mbrown@email.com', '654 Maple Dr, City', '555-3995', 4, 'CIGNA-77889', 'None', 'None'),
('Sarah Wilson', '1982-12-05', 'Female', 'A-', '555-3006', 'swilson@email.com', '987 Cedar Ln, City', '555-3994', 5, 'HUM-99001', 'Aspirin', 'Hypothyroidism'),
('David Martinez', '1992-04-25', 'Male', 'B-', '555-3007', 'dmartinez@email.com', '147 Birch Blvd, City', '555-3993', 2, 'AETNA-22334', 'None', 'None'),
('Lisa Anderson', '1978-09-14', 'Female', 'O+', '555-3008', 'landerson@email.com', '258 Spruce Ave, City', '555-3992', 3, 'UHC-55667', 'Iodine', 'High Cholesterol');

-- Appointments
INSERT INTO appointments (appointment_id, confirmation_code, patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status, urgency_level) VALUES
('APT-001', 'HC-ABC123', 1, 1, CURRENT_DATE + 1, '09:00', 'Annual checkup', 'scheduled', 'routine'),
('APT-002', 'HC-DEF456', 2, 3, CURRENT_DATE + 2, '11:00', 'Chest pain evaluation', 'scheduled', 'urgent'),
('APT-003', 'HC-GHI789', 3, 4, CURRENT_DATE + 1, '14:00', 'Knee pain', 'scheduled', 'routine'),
('APT-004', 'HC-JKL012', 4, 5, CURRENT_DATE + 2, '10:00', 'Skin rash', 'scheduled', 'routine'),
('APT-005', 'HC-MNO345', 5, 2, CURRENT_DATE, '14:00', 'Fever and cold', 'completed', 'same_day');

-- Medical Records
INSERT INTO medical_records (record_id, patient_id, doctor_id, appointment_id, diagnosis, symptoms, treatment_plan, visit_date) VALUES
('MR-001', 5, 2, 5, 'Upper Respiratory Infection', 'Fever, cough, sore throat', 'Rest, fluids, antibiotics prescribed', CURRENT_DATE),
('MR-002', 1, 1, NULL, 'Hypertension', 'Elevated blood pressure', 'Blood pressure medication, diet modification', CURRENT_DATE - 30),
('MR-003', 3, 2, NULL, 'Type 2 Diabetes', 'High blood sugar', 'Metformin, diet control, exercise', CURRENT_DATE - 60);

-- Medications
INSERT INTO medications (name, generic_name, description, dosage_forms, manufacturer, price_per_unit, stock_quantity) VALUES
('Amoxicillin', 'Amoxicillin', 'Antibiotic for bacterial infections', ARRAY['250mg capsule', '500mg capsule'], 'PharmaCo', 0.50, 5000),
('Lisinopril', 'Lisinopril', 'ACE inhibitor for hypertension', ARRAY['10mg tablet', '20mg tablet'], 'MediGen', 0.30, 3000),
('Metformin', 'Metformin', 'Diabetes medication', ARRAY['500mg tablet', '1000mg tablet'], 'DiabetesCare', 0.25, 4000),
('Ibuprofen', 'Ibuprofen', 'Pain reliever and anti-inflammatory', ARRAY['200mg tablet', '400mg tablet'], 'PainRelief Inc', 0.15, 10000),
('Omeprazole', 'Omeprazole', 'Proton pump inhibitor for acid reflux', ARRAY['20mg capsule', '40mg capsule'], 'GastroMed', 0.40, 2500),
('Atorvastatin', 'Atorvastatin', 'Statin for cholesterol', ARRAY['10mg tablet', '20mg tablet', '40mg tablet'], 'CardioPharm', 0.60, 3500),
('Albuterol', 'Albuterol', 'Bronchodilator for asthma', ARRAY['Inhaler 90mcg'], 'RespiCare', 25.00, 500),
('Azithromycin', 'Azithromycin', 'Antibiotic', ARRAY['250mg tablet', '500mg tablet'], 'BioPharm', 1.20, 2000),
('Prednisone', 'Prednisone', 'Corticosteroid for inflammation', ARRAY['5mg tablet', '10mg tablet', '20mg tablet'], 'ImmunoMed', 0.35, 1500),
('Gabapentin', 'Gabapentin', 'Nerve pain medication', ARRAY['300mg capsule', '600mg capsule'], 'NeuroCare', 0.80, 2000);

-- Prescriptions
INSERT INTO prescriptions (prescription_id, patient_id, doctor_id, medication_id, dosage, frequency, duration, instructions, prescribed_date, status) VALUES
('RX-001', 5, 2, 1, '500mg', 'Three times daily', '7 days', 'Take with food', CURRENT_DATE, 'active'),
('RX-002', 1, 1, 2, '10mg', 'Once daily', '90 days', 'Take in morning', CURRENT_DATE - 30, 'active'),
('RX-003', 3, 2, 3, '500mg', 'Twice daily', '90 days', 'Take with meals', CURRENT_DATE - 60, 'active'),
('RX-004', 4, 1, 7, '90mcg', 'As needed', '30 days', 'Use during asthma attacks', CURRENT_DATE - 15, 'active');

-- Lab Results
INSERT INTO lab_results (result_id, patient_id, doctor_id, test_name, test_type, result_value, unit, reference_range, status, test_date, result_date) VALUES
('LAB-001', 1, 1, 'Complete Blood Count', 'Hematology', '12.5', 'g/dL', '12-16 g/dL', 'completed', CURRENT_DATE - 5, CURRENT_DATE - 3),
('LAB-002', 3, 2, 'Fasting Blood Glucose', 'Chemistry', '145', 'mg/dL', '70-100 mg/dL', 'completed', CURRENT_DATE - 7, CURRENT_DATE - 5),
('LAB-003', 5, 2, 'Throat Culture', 'Microbiology', 'Positive for Streptococcus', '', '', 'completed', CURRENT_DATE - 1, CURRENT_DATE),
('LAB-004', 6, 1, 'Lipid Panel', 'Chemistry', 'Total: 245', 'mg/dL', '<200 mg/dL', 'completed', CURRENT_DATE - 10, CURRENT_DATE - 8),
('LAB-005', 2, 3, 'Cardiac Enzyme Panel', 'Chemistry', 'Normal', '', '', 'pending', CURRENT_DATE, NULL);

-- Rooms
INSERT INTO rooms (room_number, room_type, department_id, floor, capacity, status, daily_rate, features) VALUES
('101', 'General Ward', 5, 1, 4, 'occupied', 150.00, ARRAY['TV', 'Bathroom']),
('102', 'General Ward', 5, 1, 4, 'available', 150.00, ARRAY['TV', 'Bathroom']),
('201', 'Private Room', 1, 2, 1, 'occupied', 350.00, ARRAY['TV', 'Private Bathroom', 'WiFi', 'Recliner']),
('202', 'Private Room', 1, 2, 1, 'available', 350.00, ARRAY['TV', 'Private Bathroom', 'WiFi', 'Recliner']),
('301', 'ICU', 8, 3, 1, 'occupied', 800.00, ARRAY['Advanced Monitoring', 'Ventilator']),
('302', 'ICU', 8, 3, 1, 'available', 800.00, ARRAY['Advanced Monitoring', 'Ventilator']),
('A01', 'Operating Room', 2, 2, 1, 'available', 2000.00, ARRAY['Surgical Equipment', 'Anesthesia']),
('A02', 'Operating Room', 2, 2, 1, 'occupied', 2000.00, ARRAY['Surgical Equipment', 'Anesthesia']),
('B01', 'Emergency Room', 8, 1, 1, 'available', 500.00, ARRAY['Emergency Equipment', 'Monitoring']),
('C01', 'Maternity Suite', 6, 2, 1, 'available', 400.00, ARRAY['Baby Bassinet', 'Private Bathroom', 'TV']);

-- Staff
INSERT INTO staff (name, role, department_id, phone, email, shift, employee_id) VALUES
('Nancy Green', 'Registered Nurse', 5, '555-4001', 'ngreen@hospital.com', 'Day', 'EMP-001'),
('Tom Harris', 'Registered Nurse', 1, '555-4002', 'tharris@hospital.com', 'Night', 'EMP-002'),
('Rachel Moore', 'Lab Technician', 10, '555-4003', 'rmoore@hospital.com', 'Day', 'EMP-003'),
('Chris Taylor', 'Radiology Technician', 9, '555-4004', 'ctaylor@hospital.com', 'Day', 'EMP-004'),
('Angela White', 'Pharmacist', 5, '555-4005', 'awhite@hospital.com', 'Day', 'EMP-005'),
('Mark Jackson', 'Receptionist', 5, '555-4006', 'mjackson@hospital.com', 'Day', 'EMP-006'),
('Linda Thompson', 'Billing Specialist', 5, '555-4007', 'lthompson@hospital.com', 'Day', 'EMP-007'),
('Kevin Martin', 'Physical Therapist', 2, '555-4008', 'kmartin@hospital.com', 'Day', 'EMP-008');

-- Billing
INSERT INTO billing (bill_id, patient_id, appointment_id, total_amount, paid_amount, insurance_covered, payment_status, payment_method, bill_date, due_date) VALUES
('BILL-001', 5, 5, 275.00, 275.00, 200.00, 'paid', 'Credit Card', CURRENT_DATE, CURRENT_DATE),
('BILL-002', 1, 1, 150.00, 0.00, 120.00, 'pending', NULL, CURRENT_DATE + 1, CURRENT_DATE + 31),
('BILL-003', 3, 3, 225.00, 0.00, 180.00, 'pending', NULL, CURRENT_DATE + 1, CURRENT_DATE + 31);
