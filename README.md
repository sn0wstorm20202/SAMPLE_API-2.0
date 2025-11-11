# 🏥 Hospital API - Voice Agent Ready

A comprehensive, production-ready hospital management API designed specifically for voice agent integration. Built with Node.js, Express, and PostgreSQL (Neon Database).

## ✨ Features

- ✅ **No Authorization Required** - Simple, straightforward access for demos
- ✅ **Comprehensive Hospital Data** - 13+ entities covering all hospital operations
- ✅ **Voice Agent Optimized** - Clear endpoints with contextual descriptions
- ✅ **Neon PostgreSQL Database** - Cloud-hosted, scalable database
- ✅ **Sample Data Included** - Pre-populated with realistic hospital data
- ✅ **RESTful API Design** - Clean, intuitive endpoint structure

---

## 📊 Database Schema

The API includes the following entities:

1. **Departments** - Hospital departments (Cardiology, Orthopedics, etc.)
2. **Doctors** - Medical staff with specialties, availability, ratings
3. **Patients** - Patient records with medical history
4. **Appointments** - Booking system with confirmation codes
5. **Medical Records** - Diagnoses, treatments, visit history
6. **Medications** - Pharmacy inventory
7. **Prescriptions** - Patient medications with dosage instructions
8. **Lab Results** - Test results with reference ranges
9. **Rooms** - Hospital rooms and availability
10. **Billing** - Payment tracking and insurance
11. **Staff** - Nurses, technicians, and other staff
12. **Insurance Providers** - Accepted insurance companies
13. **Doctor Availability** - Time slot management

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
node setup-database.js
```

This will:
- Connect to Neon database
- Create all tables
- Populate with sample data
- Verify data integrity

### 3. Start the Server
```bash
npm start
```

Server will run on `http://localhost:3000`

### 4. Test the API
Open your browser and visit:
- `http://localhost:3000/health` - Health check
- `http://localhost:3000/api/stats` - System statistics
- `http://localhost:3000/api/doctors` - List all doctors
- `http://localhost:3000/api/departments` - List departments

Or run the test suite:
```bash
node test-api.js
```

---

## 📡 API Endpoints Summary

### Core Endpoints

| Category | Endpoint | Method | Description |
|----------|----------|--------|-------------|
| Health | `/health` | GET | System status |
| Stats | `/api/stats` | GET | Database statistics |
| Departments | `/api/departments` | GET | List all departments |
| Doctors | `/api/doctors` | GET | List all doctors |
| Doctors | `/api/doctors/:id/availability` | GET | Doctor time slots |
| Doctors | `/api/doctors/search` | POST | Search by symptoms |
| Patients | `/api/patients` | GET | List all patients |
| Patients | `/api/patients/phone/:phone` | GET | Find by phone |
| Patients | `/api/patients` | POST | Register new patient |
| Appointments | `/api/appointments` | GET | List appointments |
| Appointments | `/api/appointments/book` | POST | Book appointment |
| Appointments | `/api/appointments/:id/cancel` | PUT | Cancel appointment |
| Medical Records | `/api/medical-records` | GET | Patient medical history |
| Medications | `/api/medications` | GET | Pharmacy inventory |
| Prescriptions | `/api/prescriptions` | GET | Active prescriptions |
| Lab Results | `/api/lab-results` | GET | Test results |
| Rooms | `/api/rooms` | GET | Hospital rooms |
| Rooms | `/api/rooms/available` | GET | Available rooms only |
| Billing | `/api/billing` | GET | Bills and payments |
| Staff | `/api/staff` | GET | Hospital staff |
| Insurance | `/api/insurance-providers` | GET | Insurance companies |

**See `API_DOCUMENTATION.md` for complete endpoint details with examples!**

---

## 🎯 Voice Agent Integration

### Example Flows

#### 1. Appointment Booking
```
User: "I want to book an appointment"
→ GET /api/patients/phone/{phone} (find patient)
→ POST /api/doctors/search (find suitable doctor)
→ GET /api/doctors/{id}/availability (show time slots)
→ POST /api/appointments/book (confirm booking)
→ Return confirmation code
```

#### 2. Doctor Search
```
User: "I have chest pain"
→ POST /api/doctors/search with symptoms="chest pain"
→ Returns cardiologists with ratings and availability
```

#### 3. Check Results
```
User: "Are my lab results ready?"
→ GET /api/lab-results?patient_id={id}&status=completed
→ Return test results with reference ranges
```

---

## 🗂️ Project Structure

```
Sample_Api/
├── server.js                 # Main API server
├── database-setup.sql        # Database schema + sample data
├── setup-database.js         # Database setup script
├── test-api.js              # API testing script
├── API_DOCUMENTATION.md     # Complete API reference
├── README.md                # This file
├── package.json             # Dependencies
└── node_modules/            # Installed packages
```

---

## 📦 Dependencies

- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **pg** - PostgreSQL client for Node.js

---

## 🔧 Configuration

### Database Connection
The Neon database connection is configured in `server.js`:

```javascript
const pool = new Pool({
    connectionString: 'postgresql://...',
    ssl: {
        require: true,
        rejectUnauthorized: false
    }
});
```

### Port
Default port is `3000`. Change via environment variable:
```bash
PORT=8080 npm start
```

---

## 📊 Sample Data

The database comes pre-populated with:
- 10 Departments
- 10 Doctors (various specialties)
- 8 Patients
- 5 Appointments
- 10 Medications
- 3 Medical Records
- 5 Lab Results
- 10 Rooms
- 8 Staff Members
- 3 Billing Records
- 5 Insurance Providers
- 50+ Doctor availability slots

---

## 🧪 Testing

### Manual Testing with cURL

```bash
# Get all doctors
curl http://localhost:3000/api/doctors

# Search for cardiologists
curl http://localhost:3000/api/doctors?specialty=Cardiology

# Get patient by phone
curl http://localhost:3000/api/patients/phone/555-3001

# Get appointments for today
curl http://localhost:3000/api/appointments?date=2025-09-24

# Book appointment
curl -X POST http://localhost:3000/api/appointments/book \
  -H "Content-Type: application/json" \
  -d '{
    "patient_id": 1,
    "doctor_id": 1,
    "appointment_date": "2025-09-25",
    "appointment_time": "09:00:00",
    "reason_for_visit": "Annual checkup"
  }'
```

### Automated Testing
```bash
node test-api.js
```

---

## 🎨 Response Format

All responses follow a consistent format:

**Success:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message"
}
```

---

## 🔍 Query Parameters

Many endpoints support filtering via query parameters:

- **Doctors:** `?specialty=Cardiology&location=Main Campus&available=true`
- **Appointments:** `?status=scheduled&date=2025-09-24`
- **Lab Results:** `?patient_id=1&status=completed`
- **Medications:** `?search=ibuprofen&in_stock=true`
- **Rooms:** `?status=available&room_type=Private Room`
- **Billing:** `?patient_id=1&payment_status=pending`
- **Staff:** `?role=Registered Nurse&shift=Day`

---

## 🌐 CORS Enabled

The API has CORS enabled for all origins, making it easy to integrate with any frontend or voice agent platform.

---

## 🔐 Security Note

**This API has no authentication** - it's designed for demos and development. For production use, implement:
- API keys
- OAuth 2.0
- Rate limiting
- Input validation
- SQL injection prevention (already using parameterized queries)

---

## 📝 Development

### Adding New Endpoints

1. Add route in `server.js`
2. Follow existing patterns (async/await, error handling)
3. Document in `API_DOCUMENTATION.md`
4. Test with `test-api.js`

### Database Changes

1. Modify `database-setup.sql`
2. Run `node setup-database.js`
3. Update server endpoints
4. Update documentation

---

## 🤝 Voice Agent Platforms

This API works seamlessly with:
- **BHA (Bland AI)** - Voice agent platform
- **Vapi** - Voice AI
- **Twilio** - Programmable voice
- **Google Dialogflow** - Conversational AI
- **Amazon Lex** - Chatbots
- **Custom voice agents** - Any HTTP-capable system

---

## 📚 Documentation

- **`API_DOCUMENTATION.md`** - Complete endpoint reference with examples
- **`database-setup.sql`** - Database schema and sample data
- **Inline comments** - Code documentation in `server.js`

---

## 🎯 Use Cases

Perfect for:
- 🎙️ **Voice Agent Demos** - Hospital appointment booking
- 📱 **Mobile Apps** - Patient portals
- 🖥️ **Web Dashboards** - Hospital management systems
- 🧪 **Testing & Development** - Learning APIs
- 🏫 **Educational Projects** - Database and API tutorials

---

## ⚡ Performance

- **Connection Pooling** - Efficient database connections
- **Async/Await** - Non-blocking operations
- **Indexed Queries** - Fast data retrieval
- **Transaction Support** - Data integrity for bookings

---

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Re-run setup
node setup-database.js
```

### Port Already in Use
```bash
# Use different port
PORT=4000 npm start
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

---

## 📞 API Usage Examples

### JavaScript/Node.js
```javascript
const response = await fetch('http://localhost:3000/api/doctors');
const data = await response.json();
console.log(data.doctors);
```

### Python
```python
import requests
response = requests.get('http://localhost:3000/api/doctors')
doctors = response.json()['doctors']
```

### cURL
```bash
curl http://localhost:3000/api/doctors
```

---

## 🎉 Ready to Use!

Your hospital API is now ready for voice agent integration. Start the server and begin building your voice-enabled healthcare application!

```bash
npm start
```

Then visit: **http://localhost:3000/health**

---

## 📄 License

MIT License - Feel free to use for demos, learning, and development!

---

**Built with ❤️ for seamless voice agent integration!** 🚀

For questions or issues, check `API_DOCUMENTATION.md` for detailed endpoint information.
