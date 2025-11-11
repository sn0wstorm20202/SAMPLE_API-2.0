# 🎙️ Voice Agent API Endpoints - Quick Reference

## Base URL: `http://localhost:3000`

---

## 📋 ALL ENDPOINTS FOR BHA VOICE AGENT

### 1. **Health Check**
```
GET /health
```
**Use:** Verify system is online

---

### 2. **Get Statistics**
```
GET /api/stats
```
**Use:** Get hospital overview (total doctors, patients, etc.)

---

### 3. **List All Departments**
```
GET /api/departments
```
**Use:** "What departments do you have?"

---

### 4. **Get Specific Department**
```
GET /api/departments/:id
```
**Example:** `/api/departments/1`

---

### 5. **List All Doctors**
```
GET /api/doctors
GET /api/doctors?specialty=Cardiology
GET /api/doctors?location=Main Campus
GET /api/doctors?available=true
```
**Use:** "Show me available doctors" or "Which cardiologists are available?"

---

### 6. **Get Specific Doctor**
```
GET /api/doctors/:id
```
**Example:** `/api/doctors/1`

---

### 7. **Get Doctor Availability**
```
GET /api/doctors/:id/availability
```
**Use:** "When is Dr. Johnson available?"

---

### 8. **Search Doctors by Symptoms**
```
POST /api/doctors/search
Body: {
  "symptoms": "chest pain",
  "specialty": "Cardiology",
  "location": "Main Campus",
  "urgency": "urgent"
}
```
**Use:** "I have chest pain, who can I see?"

---

### 9. **List All Patients**
```
GET /api/patients
```

---

### 10. **Get Specific Patient**
```
GET /api/patients/:id
```
**Example:** `/api/patients/1`

---

### 11. **Find Patient by Phone**
```
GET /api/patients/phone/:phone
```
**Example:** `/api/patients/phone/555-3001`
**Use:** "My phone number is 555-3001"

---

### 12. **Register New Patient**
```
POST /api/patients
Body: {
  "name": "Jane Doe",
  "date_of_birth": "1990-01-15",
  "gender": "Female",
  "blood_group": "A+",
  "phone": "555-9999",
  "email": "jane@email.com",
  "address": "123 Main St",
  "emergency_contact": "555-8888",
  "insurance_provider_id": 1,
  "insurance_policy_number": "BCBS-99999",
  "allergies": "None",
  "chronic_conditions": "None"
}
```
**Use:** "I'm a new patient"

---

### 13. **List All Appointments**
```
GET /api/appointments
GET /api/appointments?status=scheduled
GET /api/appointments?date=2025-09-24
```
**Use:** "What are today's appointments?"

---

### 14. **Get Specific Appointment**
```
GET /api/appointments/:id
```
**Example:** `/api/appointments/1`

---

### 15. **Find Appointment by Confirmation Code**
```
GET /api/appointments/confirmation/:code
```
**Example:** `/api/appointments/confirmation/HC-ABC123`
**Use:** "My confirmation code is HC-ABC123"

---

### 16. **Book Appointment**
```
POST /api/appointments/book
Body: {
  "patient_id": 1,
  "doctor_id": 1,
  "appointment_date": "2025-09-25",
  "appointment_time": "09:00:00",
  "reason_for_visit": "Annual checkup",
  "urgency_level": "routine",
  "notes": "First visit"
}
```
**Use:** "Book me with Dr. Johnson tomorrow at 9 AM"

---

### 17. **Cancel Appointment**
```
PUT /api/appointments/:id/cancel
```
**Use:** "I need to cancel my appointment"

---

### 18. **Get Medical Records**
```
GET /api/medical-records
GET /api/medical-records?patient_id=1
```
**Use:** "Show me my medical history"

---

### 19. **Get Specific Medical Record**
```
GET /api/medical-records/:id
```

---

### 20. **List All Medications**
```
GET /api/medications
GET /api/medications?search=ibuprofen
GET /api/medications?in_stock=true
```
**Use:** "Do you have ibuprofen?"

---

### 21. **Get Specific Medication**
```
GET /api/medications/:id
```

---

### 22. **Get Prescriptions**
```
GET /api/prescriptions
GET /api/prescriptions?patient_id=1
GET /api/prescriptions?status=active
```
**Use:** "What medications am I taking?"

---

### 23. **Get Lab Results**
```
GET /api/lab-results
GET /api/lab-results?patient_id=1
GET /api/lab-results?status=completed
```
**Use:** "Are my lab results ready?"

---

### 24. **Get Specific Lab Result**
```
GET /api/lab-results/:id
```

---

### 25. **List All Rooms**
```
GET /api/rooms
GET /api/rooms?status=available
GET /api/rooms?room_type=Private Room
```
**Use:** "Do you have any available rooms?"

---

### 26. **Get Available Rooms Only**
```
GET /api/rooms/available
```

---

### 27. **Get Bills**
```
GET /api/billing
GET /api/billing?patient_id=1
GET /api/billing?payment_status=pending
```
**Use:** "What's my bill?"

---

### 28. **Get Specific Bill**
```
GET /api/billing/:id
```

---

### 29. **List Staff**
```
GET /api/staff
GET /api/staff?role=Registered Nurse
GET /api/staff?shift=Day
```
**Use:** "Who's the nurse on duty?"

---

### 30. **Get Insurance Providers**
```
GET /api/insurance-providers
```
**Use:** "What insurance do you accept?"

---

## 🔥 MOST COMMON VOICE AGENT FLOWS

### Flow 1: Appointment Booking
```
1. GET /api/patients/phone/555-3001          (find patient)
2. POST /api/doctors/search                  (find suitable doctor)
3. GET /api/doctors/1/availability           (check time slots)
4. POST /api/appointments/book               (book appointment)
```

### Flow 2: Check Appointment
```
1. GET /api/patients/phone/555-3001          (identify caller)
2. GET /api/appointments?patient_id=1&status=scheduled
```

### Flow 3: Find Doctor
```
1. POST /api/doctors/search                  (based on symptoms)
2. GET /api/doctors/3/availability           (show available times)
```

### Flow 4: Check Lab Results
```
1. GET /api/patients/phone/555-3001          (identify patient)
2. GET /api/lab-results?patient_id=1&status=completed
```

### Flow 5: Cancel Appointment
```
1. GET /api/patients/phone/555-3001          (identify caller)
2. GET /api/appointments?patient_id=1&status=scheduled
3. PUT /api/appointments/5/cancel            (cancel specific appointment)
```

---

## 📊 RESPONSE EXAMPLES

### Success Response
```json
{
  "success": true,
  "count": 10,
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Sarah Johnson",
      "specialty": "Family Medicine",
      "location": "Main Campus",
      "consultation_fee": "150.00",
      "rating": "4.80"
    }
  ]
}
```

### Error Response
```json
{
  "success": false,
  "error": "Doctor not found"
}
```

---

## 🎯 INTEGRATION TIPS FOR BHA

### 1. Patient Identification
Always start by identifying the caller:
```
GET /api/patients/phone/{phone_number}
```

### 2. Error Handling
Check `success` field in response:
```javascript
if (response.success === false) {
    // Handle error
    console.log(response.error);
}
```

### 3. Data Validation
Check if data exists before using:
```javascript
if (response.count > 0) {
    // Use response.doctors
}
```

### 4. Confirmation Codes
Always provide confirmation codes to users:
```javascript
appointment.confirmation_code  // "HC-ABC123"
```

### 5. Time Slots
Format time slots in user-friendly way:
```javascript
"09:00:00" → "9 AM"
"14:30:00" → "2:30 PM"
```

---

## 🚀 TESTING ENDPOINTS

### Browser (GET only)
```
http://localhost:3000/api/doctors
http://localhost:3000/api/departments
http://localhost:3000/health
```

### cURL (POST/PUT)
```bash
curl -X POST http://localhost:3000/api/doctors/search \
  -H "Content-Type: application/json" \
  -d '{"symptoms":"chest pain","specialty":"Cardiology"}'
```

### Postman
Import collection with all 30 endpoints for easy testing.

---

## ⚡ QUICK START

1. **Start Server:**
   ```bash
   npm start
   ```

2. **Test Health:**
   ```
   http://localhost:3000/health
   ```

3. **Integrate with BHA:**
   Use these endpoints in your voice agent flows!

---

## 📞 COMMON USER PHRASES → API CALLS

| User Says | API Call |
|-----------|----------|
| "I want to book an appointment" | GET /api/patients/phone/{phone} → POST /api/doctors/search |
| "What doctors are available?" | GET /api/doctors?available=true |
| "I have chest pain" | POST /api/doctors/search (symptoms: "chest pain") |
| "When is Dr. Johnson free?" | GET /api/doctors/{id}/availability |
| "What's my confirmation code?" | GET /api/appointments/confirmation/{code} |
| "Cancel my appointment" | PUT /api/appointments/{id}/cancel |
| "Are my results ready?" | GET /api/lab-results?patient_id={id}&status=completed |
| "What's my bill?" | GET /api/billing?patient_id={id} |
| "What insurance do you take?" | GET /api/insurance-providers |
| "Do you have a private room?" | GET /api/rooms?status=available&room_type=Private Room |

---

**✅ All 30 endpoints ready for BHA voice agent integration!**

For detailed documentation, see `API_DOCUMENTATION.md`
