# Hospital API Documentation for Voice Agent Integration

## Base URL
```
http://localhost:3000
```

## Overview
This API provides comprehensive access to hospital data including doctors, patients, appointments, medical records, medications, lab results, billing, rooms, and staff information. **No authorization required** - designed for easy voice agent integration.

---

## 📋 TABLE OF CONTENTS

1. [Health & Stats](#health--stats)
2. [Departments](#departments)
3. [Doctors](#doctors)
4. [Patients](#patients)
5. [Appointments](#appointments)
6. [Medical Records](#medical-records)
7. [Medications](#medications)
8. [Prescriptions](#prescriptions)
9. [Lab Results](#lab-results)
10. [Rooms](#rooms)
11. [Billing](#billing)
12. [Staff](#staff)
13. [Insurance Providers](#insurance-providers)

---

## HEALTH & STATS

### Health Check
**GET** `/health`

Check if the API is running and database is connected.

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2025-09-24T10:30:00.000Z",
  "uptime": 1234.56,
  "database": "connected"
}
```

**Voice Agent Context:**
"Use this to verify the hospital system is online and operational."

---

### Get Statistics
**GET** `/api/stats`

Get summary statistics of the hospital system.

**Response:**
```json
{
  "success": true,
  "statistics": {
    "total_doctors": 10,
    "total_patients": 8,
    "total_appointments": 5,
    "total_departments": 10
  }
}
```

**Voice Agent Context:**
"Get quick overview of hospital capacity and current data."

---

## DEPARTMENTS

### Get All Departments
**GET** `/api/departments`

List all hospital departments.

**Response:**
```json
{
  "success": true,
  "count": 10,
  "departments": [
    {
      "id": 1,
      "name": "Cardiology",
      "description": "Heart and cardiovascular system care",
      "phone": "555-0101",
      "location": "Building A, Floor 3",
      "head_doctor": "Dr. Lisa Rodriguez",
      "created_at": "2025-09-24T10:00:00.000Z"
    }
  ]
}
```

**Voice Agent Context:**
"Tell the user which medical departments are available in the hospital and their locations."

---

### Get Department by ID
**GET** `/api/departments/:id`

Get details of a specific department.

**Example:** `/api/departments/1`

**Voice Agent Context:**
"Get specific information about a department when user asks about it."

---

## DOCTORS

### Get All Doctors
**GET** `/api/doctors`

List all doctors. Supports filtering.

**Query Parameters:**
- `specialty` - Filter by specialty (e.g., "Cardiology")
- `location` - Filter by location (e.g., "Main Campus")
- `available` - Filter by availability (true/false)

**Examples:**
- `/api/doctors` - All doctors
- `/api/doctors?specialty=Cardiology` - Only cardiologists
- `/api/doctors?location=Main Campus&available=true` - Available doctors at Main Campus

**Response:**
```json
{
  "success": true,
  "count": 10,
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Sarah Johnson",
      "specialty": "Family Medicine",
      "department_id": 5,
      "license_number": "MD-001",
      "phone": "555-2001",
      "email": "sjohnson@hospital.com",
      "location": "Main Campus",
      "consultation_fee": "150.00",
      "experience_years": 12,
      "rating": "4.80",
      "available": true,
      "department_name": "Family Medicine"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Which doctors are available?' or 'Show me cardiologists', use this endpoint."

---

### Get Doctor by ID
**GET** `/api/doctors/:id`

Get details of a specific doctor.

**Example:** `/api/doctors/1`

**Voice Agent Context:**
"Get detailed information about a specific doctor."

---

### Get Doctor Availability
**GET** `/api/doctors/:id/availability`

Get available time slots for a specific doctor.

**Example:** `/api/doctors/1/availability`

**Response:**
```json
{
  "success": true,
  "count": 10,
  "availability": [
    {
      "id": 1,
      "doctor_id": 1,
      "available_date": "2025-09-24",
      "available_time": "09:00:00",
      "is_booked": false,
      "created_at": "2025-09-24T10:00:00.000Z"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'When is Dr. Johnson available?' or 'Show me available time slots for cardiology doctor', use this."

---

### Search Doctors
**POST** `/api/doctors/search`

Search doctors by symptoms, specialty, location, and urgency.

**Request Body:**
```json
{
  "symptoms": "chest pain",
  "specialty": "Cardiology",
  "location": "Main Campus",
  "urgency": "urgent"
}
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "doctors": [
    {
      "id": 3,
      "name": "Dr. Lisa Rodriguez",
      "specialty": "Cardiology",
      "location": "Downtown Branch",
      "consultation_fee": "250.00",
      "rating": "4.90",
      "available_slots": 8
    }
  ],
  "search_criteria": {
    "symptoms": "chest pain",
    "specialty": "Cardiology",
    "location": "Main Campus",
    "urgency": "urgent"
  }
}
```

**Voice Agent Context:**
"When user describes symptoms like 'I have chest pain' or 'I need urgent care', search for appropriate doctors."

---

## PATIENTS

### Get All Patients
**GET** `/api/patients`

List all registered patients.

**Response:**
```json
{
  "success": true,
  "count": 8,
  "patients": [
    {
      "id": 1,
      "name": "John Smith",
      "date_of_birth": "1985-05-15",
      "gender": "Male",
      "blood_group": "O+",
      "phone": "555-3001",
      "email": "jsmith@email.com",
      "address": "123 Main St, City",
      "emergency_contact": "555-3999",
      "insurance_provider_id": 1,
      "insurance_policy_number": "BCBS-12345",
      "allergies": "Penicillin",
      "chronic_conditions": "Hypertension",
      "insurance_provider_name": "BlueCross BlueShield"
    }
  ]
}
```

**Voice Agent Context:**
"List all patients in the system."

---

### Get Patient by ID
**GET** `/api/patients/:id`

Get details of a specific patient.

**Example:** `/api/patients/1`

**Voice Agent Context:**
"Get patient details by ID."

---

### Search Patient by Phone
**GET** `/api/patients/phone/:phone`

Find patient by phone number.

**Example:** `/api/patients/phone/555-3001`

**Response:**
```json
{
  "success": true,
  "patient": {
    "id": 1,
    "name": "John Smith",
    "phone": "555-3001",
    "allergies": "Penicillin",
    "chronic_conditions": "Hypertension"
  }
}
```

**Voice Agent Context:**
"When user provides phone number to lookup their information: 'My phone is 555-3001'."

---

### Create New Patient
**POST** `/api/patients`

Register a new patient in the system.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "date_of_birth": "1990-01-15",
  "gender": "Female",
  "blood_group": "A+",
  "phone": "555-9999",
  "email": "janedoe@email.com",
  "address": "456 Elm St, City",
  "emergency_contact": "555-8888",
  "insurance_provider_id": 1,
  "insurance_policy_number": "BCBS-99999",
  "allergies": "None",
  "chronic_conditions": "None"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Patient created successfully",
  "patient": {
    "id": 9,
    "name": "Jane Doe",
    "phone": "555-9999"
  }
}
```

**Voice Agent Context:**
"When a new patient needs to register: 'I'm a new patient' - collect their information and create profile."

---

## APPOINTMENTS

### Get All Appointments
**GET** `/api/appointments`

List all appointments. Supports filtering.

**Query Parameters:**
- `status` - Filter by status (scheduled, completed, cancelled)
- `date` - Filter by date (YYYY-MM-DD)

**Examples:**
- `/api/appointments` - All appointments
- `/api/appointments?status=scheduled` - Only scheduled appointments
- `/api/appointments?date=2025-09-24` - Appointments on specific date

**Response:**
```json
{
  "success": true,
  "count": 5,
  "appointments": [
    {
      "id": 1,
      "appointment_id": "APT-001",
      "confirmation_code": "HC-ABC123",
      "patient_id": 1,
      "doctor_id": 1,
      "appointment_date": "2025-09-25",
      "appointment_time": "09:00:00",
      "reason_for_visit": "Annual checkup",
      "status": "scheduled",
      "urgency_level": "routine",
      "notes": null,
      "patient_name": "John Smith",
      "patient_phone": "555-3001",
      "doctor_name": "Dr. Sarah Johnson",
      "doctor_specialty": "Family Medicine"
    }
  ]
}
```

**Voice Agent Context:**
"Show all appointments or filter by status/date when user asks 'What appointments do we have today?'"

---

### Get Appointment by ID
**GET** `/api/appointments/:id`

Get details of a specific appointment.

**Example:** `/api/appointments/1`

**Voice Agent Context:**
"Get full appointment details."

---

### Get Appointment by Confirmation Code
**GET** `/api/appointments/confirmation/:code`

Find appointment using confirmation code.

**Example:** `/api/appointments/confirmation/HC-ABC123`

**Response:**
```json
{
  "success": true,
  "appointment": {
    "appointment_id": "APT-001",
    "confirmation_code": "HC-ABC123",
    "patient_name": "John Smith",
    "doctor_name": "Dr. Sarah Johnson",
    "appointment_date": "2025-09-25",
    "appointment_time": "09:00:00"
  }
}
```

**Voice Agent Context:**
"When user says 'My confirmation code is HC-ABC123', retrieve appointment details."

---

### Book Appointment
**POST** `/api/appointments/book`

Create a new appointment.

**Request Body:**
```json
{
  "patient_id": 1,
  "doctor_id": 1,
  "appointment_date": "2025-09-25",
  "appointment_time": "09:00:00",
  "reason_for_visit": "Annual checkup",
  "urgency_level": "routine",
  "notes": "First visit"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment booked successfully",
  "appointment": {
    "appointment_id": "APT-1727180000000",
    "confirmation_code": "HC-X3K9P2",
    "patient_name": "John Smith",
    "doctor_name": "Dr. Sarah Johnson",
    "appointment_date": "2025-09-25",
    "appointment_time": "09:00:00",
    "doctor_location": "Main Campus"
  }
}
```

**Voice Agent Context:**
"Book appointment when user confirms: 'Yes, book me with Dr. Johnson tomorrow at 9 AM for annual checkup'."

---

### Cancel Appointment
**PUT** `/api/appointments/:id/cancel`

Cancel an existing appointment.

**Example:** `/api/appointments/1/cancel`

**Response:**
```json
{
  "success": true,
  "message": "Appointment cancelled successfully"
}
```

**Voice Agent Context:**
"When user says 'I need to cancel my appointment', cancel it and free up the time slot."

---

## MEDICAL RECORDS

### Get All Medical Records
**GET** `/api/medical-records`

List medical records. Supports filtering by patient.

**Query Parameters:**
- `patient_id` - Filter by patient ID

**Example:** `/api/medical-records?patient_id=1`

**Response:**
```json
{
  "success": true,
  "count": 3,
  "records": [
    {
      "id": 1,
      "record_id": "MR-001",
      "patient_id": 5,
      "doctor_id": 2,
      "appointment_id": 5,
      "diagnosis": "Upper Respiratory Infection",
      "symptoms": "Fever, cough, sore throat",
      "treatment_plan": "Rest, fluids, antibiotics prescribed",
      "notes": null,
      "visit_date": "2025-09-24",
      "patient_name": "Michael Brown",
      "doctor_name": "Dr. Michael Chen"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'What's my medical history?' or 'Show me my past diagnoses'."

---

### Get Medical Record by ID
**GET** `/api/medical-records/:id`

Get details of a specific medical record.

**Example:** `/api/medical-records/1`

**Voice Agent Context:**
"Get detailed information about a specific medical record."

---

## MEDICATIONS

### Get All Medications
**GET** `/api/medications`

List all medications in hospital pharmacy.

**Query Parameters:**
- `search` - Search by medication name
- `in_stock` - Filter in-stock items (true/false)

**Examples:**
- `/api/medications` - All medications
- `/api/medications?search=ibuprofen` - Search for ibuprofen
- `/api/medications?in_stock=true` - Only available medications

**Response:**
```json
{
  "success": true,
  "count": 10,
  "medications": [
    {
      "id": 1,
      "name": "Amoxicillin",
      "generic_name": "Amoxicillin",
      "description": "Antibiotic for bacterial infections",
      "dosage_forms": ["250mg capsule", "500mg capsule"],
      "manufacturer": "PharmaCo",
      "price_per_unit": "0.50",
      "stock_quantity": 5000,
      "requires_prescription": true
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Do you have ibuprofen?' or 'What medications are available?'"

---

### Get Medication by ID
**GET** `/api/medications/:id`

Get details of a specific medication.

**Example:** `/api/medications/1`

**Voice Agent Context:**
"Get detailed information about a medication including dosage and pricing."

---

## PRESCRIPTIONS

### Get All Prescriptions
**GET** `/api/prescriptions`

List prescriptions. Supports filtering.

**Query Parameters:**
- `patient_id` - Filter by patient
- `status` - Filter by status (active, completed, expired)

**Examples:**
- `/api/prescriptions?patient_id=1` - Patient's prescriptions
- `/api/prescriptions?status=active` - Active prescriptions

**Response:**
```json
{
  "success": true,
  "count": 4,
  "prescriptions": [
    {
      "id": 1,
      "prescription_id": "RX-001",
      "patient_id": 5,
      "doctor_id": 2,
      "medication_id": 1,
      "dosage": "500mg",
      "frequency": "Three times daily",
      "duration": "7 days",
      "instructions": "Take with food",
      "refills_allowed": 0,
      "prescribed_date": "2025-09-24",
      "status": "active",
      "patient_name": "Michael Brown",
      "doctor_name": "Dr. Michael Chen",
      "medication_name": "Amoxicillin",
      "generic_name": "Amoxicillin"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'What medications am I taking?' or 'Show my prescriptions'."

---

## LAB RESULTS

### Get All Lab Results
**GET** `/api/lab-results`

List lab results. Supports filtering.

**Query Parameters:**
- `patient_id` - Filter by patient
- `status` - Filter by status (pending, completed)

**Examples:**
- `/api/lab-results?patient_id=1` - Patient's lab results
- `/api/lab-results?status=completed` - Completed tests

**Response:**
```json
{
  "success": true,
  "count": 5,
  "lab_results": [
    {
      "id": 1,
      "result_id": "LAB-001",
      "patient_id": 1,
      "doctor_id": 1,
      "test_name": "Complete Blood Count",
      "test_type": "Hematology",
      "result_value": "12.5",
      "unit": "g/dL",
      "reference_range": "12-16 g/dL",
      "status": "completed",
      "test_date": "2025-09-19",
      "result_date": "2025-09-21",
      "notes": null,
      "patient_name": "John Smith",
      "doctor_name": "Dr. Sarah Johnson"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Are my lab results ready?' or 'Show me my test results'."

---

### Get Lab Result by ID
**GET** `/api/lab-results/:id`

Get details of a specific lab result.

**Example:** `/api/lab-results/1`

**Voice Agent Context:**
"Get detailed lab test results with reference ranges."

---

## ROOMS

### Get All Rooms
**GET** `/api/rooms`

List hospital rooms. Supports filtering.

**Query Parameters:**
- `status` - Filter by status (available, occupied)
- `room_type` - Filter by type (General Ward, Private Room, ICU, etc.)

**Examples:**
- `/api/rooms?status=available` - Available rooms
- `/api/rooms?room_type=Private Room` - Private rooms only

**Response:**
```json
{
  "success": true,
  "count": 10,
  "rooms": [
    {
      "id": 1,
      "room_number": "101",
      "room_type": "General Ward",
      "department_id": 5,
      "floor": 1,
      "capacity": 4,
      "status": "occupied",
      "daily_rate": "150.00",
      "features": ["TV", "Bathroom"],
      "department_name": "Family Medicine"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Do you have any available rooms?' or 'I need a private room'."

---

### Get Available Rooms
**GET** `/api/rooms/available`

List only available rooms.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "rooms": [...]
}
```

**Voice Agent Context:**
"Quick lookup for available rooms when patient needs admission."

---

## BILLING

### Get All Bills
**GET** `/api/billing`

List bills. Supports filtering.

**Query Parameters:**
- `patient_id` - Filter by patient
- `payment_status` - Filter by status (pending, paid, partial)

**Examples:**
- `/api/billing?patient_id=1` - Patient's bills
- `/api/billing?payment_status=pending` - Unpaid bills

**Response:**
```json
{
  "success": true,
  "count": 3,
  "bills": [
    {
      "id": 1,
      "bill_id": "BILL-001",
      "patient_id": 5,
      "appointment_id": 5,
      "total_amount": "275.00",
      "paid_amount": "275.00",
      "insurance_covered": "200.00",
      "payment_status": "paid",
      "payment_method": "Credit Card",
      "bill_date": "2025-09-24",
      "due_date": "2025-09-24",
      "patient_name": "Michael Brown",
      "patient_phone": "555-3005"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'What's my bill?' or 'Do I have any pending payments?'"

---

### Get Bill by ID
**GET** `/api/billing/:id`

Get details of a specific bill.

**Example:** `/api/billing/1`

**Voice Agent Context:**
"Get detailed billing information including insurance coverage."

---

## STAFF

### Get All Staff
**GET** `/api/staff`

List hospital staff. Supports filtering.

**Query Parameters:**
- `role` - Filter by role (Registered Nurse, Lab Technician, etc.)
- `shift` - Filter by shift (Day, Night)

**Examples:**
- `/api/staff?role=Registered Nurse` - All nurses
- `/api/staff?shift=Day` - Day shift staff

**Response:**
```json
{
  "success": true,
  "count": 8,
  "staff": [
    {
      "id": 1,
      "name": "Nancy Green",
      "role": "Registered Nurse",
      "department_id": 5,
      "phone": "555-4001",
      "email": "ngreen@hospital.com",
      "shift": "Day",
      "employee_id": "EMP-001",
      "department_name": "Family Medicine"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Who's the nurse on duty?' or 'I need to speak with a staff member'."

---

## INSURANCE PROVIDERS

### Get All Insurance Providers
**GET** `/api/insurance-providers`

List accepted insurance providers.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "providers": [
    {
      "id": 1,
      "name": "BlueCross BlueShield",
      "policy_types": ["PPO", "HMO", "Medicare"],
      "contact_phone": "555-1001",
      "contact_email": "support@bcbs.com"
    }
  ]
}
```

**Voice Agent Context:**
"When user asks 'Do you accept BlueCross insurance?' or 'What insurance do you take?'"

---

## ERROR RESPONSES

All endpoints follow consistent error format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created (for POST requests)
- `400` - Bad Request (missing parameters)
- `404` - Not Found
- `409` - Conflict (e.g., time slot already booked)
- `500` - Internal Server Error

---

## VOICE AGENT INTEGRATION TIPS

### 1. **Patient Lookup Flow**
```
User: "I want to book an appointment"
Agent: Use GET /api/patients/phone/:phone to find patient
Agent: If not found, use POST /api/patients to register
```

### 2. **Doctor Search Flow**
```
User: "I have chest pain"
Agent: Use POST /api/doctors/search with symptoms="chest pain"
Agent: Get available doctors with specialty matching symptoms
Agent: Use GET /api/doctors/:id/availability to show time slots
```

### 3. **Appointment Booking Flow**
```
User: "Book me with Dr. Johnson tomorrow at 9 AM"
Agent: Verify doctor availability
Agent: Use POST /api/appointments/book
Agent: Provide confirmation code to user
```

### 4. **Information Retrieval**
```
User: "What's my upcoming appointment?"
Agent: Use GET /api/appointments?patient_id=X&status=scheduled
Agent: Read out appointment details
```

### 5. **Medical History**
```
User: "What were my last test results?"
Agent: Use GET /api/lab-results?patient_id=X
Agent: Provide results with context
```

---

## QUICK REFERENCE - ALL ENDPOINTS

| Category | Method | Endpoint | Purpose |
|----------|--------|----------|---------|
| **Health** | GET | `/health` | System health check |
| **Stats** | GET | `/api/stats` | System statistics |
| **Departments** | GET | `/api/departments` | List departments |
| **Departments** | GET | `/api/departments/:id` | Get department |
| **Doctors** | GET | `/api/doctors` | List doctors |
| **Doctors** | GET | `/api/doctors/:id` | Get doctor |
| **Doctors** | GET | `/api/doctors/:id/availability` | Doctor availability |
| **Doctors** | POST | `/api/doctors/search` | Search doctors |
| **Patients** | GET | `/api/patients` | List patients |
| **Patients** | GET | `/api/patients/:id` | Get patient |
| **Patients** | GET | `/api/patients/phone/:phone` | Find by phone |
| **Patients** | POST | `/api/patients` | Create patient |
| **Appointments** | GET | `/api/appointments` | List appointments |
| **Appointments** | GET | `/api/appointments/:id` | Get appointment |
| **Appointments** | GET | `/api/appointments/confirmation/:code` | Find by code |
| **Appointments** | POST | `/api/appointments/book` | Book appointment |
| **Appointments** | PUT | `/api/appointments/:id/cancel` | Cancel appointment |
| **Medical Records** | GET | `/api/medical-records` | List records |
| **Medical Records** | GET | `/api/medical-records/:id` | Get record |
| **Medications** | GET | `/api/medications` | List medications |
| **Medications** | GET | `/api/medications/:id` | Get medication |
| **Prescriptions** | GET | `/api/prescriptions` | List prescriptions |
| **Lab Results** | GET | `/api/lab-results` | List lab results |
| **Lab Results** | GET | `/api/lab-results/:id` | Get lab result |
| **Rooms** | GET | `/api/rooms` | List rooms |
| **Rooms** | GET | `/api/rooms/available` | Available rooms |
| **Billing** | GET | `/api/billing` | List bills |
| **Billing** | GET | `/api/billing/:id` | Get bill |
| **Staff** | GET | `/api/staff` | List staff |
| **Insurance** | GET | `/api/insurance-providers` | List providers |

---

## DATABASE SETUP

Before using the API, run the database setup:

```bash
psql 'postgresql://neondb_owner:npg_aL0hEmtJ1dwg@ep-purple-forest-ah2ty3hr-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require' -f database-setup.sql
```

This creates all tables and populates sample data.

---

## RUNNING THE API

```bash
npm start
```

Server runs on `http://localhost:3000`

---

## TESTING

Use tools like:
- **Postman** - Import endpoints and test
- **cURL** - Command line testing
- **Browser** - GET requests directly in browser
- **Your Voice Agent** - Direct integration

Example cURL:
```bash
curl http://localhost:3000/api/doctors
curl http://localhost:3000/api/appointments?status=scheduled
```

---

**Built for seamless voice agent integration with BHA API calls!** 🚀
