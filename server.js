const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample hospital data (replace with your actual database)
// Replace the hospitalData object in your server.js with this updated version

const hospitalData = {
    doctors: [
        {
            id: 1,
            name: "Dr. Sarah Johnson",
            specialty: "family_medicine",
            location: "main_campus",
            available_times: [
                "2025-09-24 09:00 AM",
                "2025-09-24 02:00 PM",
                "2025-09-25 10:00 AM",
                "2025-09-26 03:00 PM",
                "2025-09-27 11:00 AM"
            ]
        },
        {
            id: 2,
            name: "Dr. Michael Chen",
            specialty: "internal_medicine",
            location: "main_campus",
            available_times: [
                "2025-09-24 11:00 AM",
                "2025-09-25 09:00 AM",
                "2025-09-26 01:00 PM",
                "2025-09-27 10:00 AM",
                "2025-09-30 02:00 PM"
            ]
        },
        {
            id: 3,
            name: "Dr. Lisa Rodriguez",
            specialty: "cardiology",
            location: "downtown_branch",
            available_times: [
                "2025-09-24 08:00 AM",
                "2025-09-25 11:00 AM",
                "2025-09-26 02:00 PM",
                "2025-09-27 09:00 AM",
                "2025-09-30 10:00 AM"
            ]
        },
        {
            id: 4,
            name: "Dr. James Wilson",
            specialty: "orthopedics",
            location: "north_location",
            available_times: [
                "2025-09-24 01:00 PM",
                "2025-09-25 03:00 PM",
                "2025-09-26 10:00 AM",
                "2025-09-27 11:00 AM",
                "2025-09-30 09:00 AM"
            ]
        },
        {
            id: 5,
            name: "Dr. Emily Brown",
            specialty: "dermatology",
            location: "main_campus",
            available_times: [
                "2025-09-25 09:00 AM",
                "2025-09-26 01:00 PM",
                "2025-09-27 10:00 AM",
                "2025-09-30 02:00 PM",
                "2025-10-01 11:00 AM"
            ]
        }
    ],
    appointments: [] // Store booked appointments
};

// Specialty matching based on symptoms
const symptomToSpecialty = {
    "chest pain": "cardiology",
    "heart": "cardiology",
    "cardiac": "cardiology",
    "joint pain": "orthopedics",
    "back pain": "orthopedics",
    "bone": "orthopedics",
    "skin": "dermatology",
    "rash": "dermatology",
    "acne": "dermatology",
    "fever": "internal_medicine",
    "cold": "family_medicine",
    "cough": "family_medicine",
    "checkup": "family_medicine",
    "physical": "family_medicine"
};

// Helper function to determine specialty from symptoms
function determineSpecialty(symptoms, requestedSpecialty) {
    if (requestedSpecialty && requestedSpecialty !== 'general_practice') {
        return requestedSpecialty;
    }

    const symptomsLower = symptoms.toLowerCase();
    for (const [keyword, specialty] of Object.entries(symptomToSpecialty)) {
        if (symptomsLower.includes(keyword)) {
            return specialty;
        }
    }

    return 'family_medicine'; // Default to family medicine
}

// Helper function to filter doctors by urgency
function filterByUrgency(doctors, urgencyLevel) {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    return doctors.map(doctor => {
        let filteredTimes = [...doctor.available_times];

        if (urgencyLevel === 'same_day') {
            filteredTimes = doctor.available_times.filter(time => time.includes(today));
        } else if (urgencyLevel === 'urgent') {
            filteredTimes = doctor.available_times.filter(time =>
                time.includes(today) || time.includes(tomorrow)
            );
        }

        return {
            ...doctor,
            available_times: filteredTimes
        };
    }).filter(doctor => doctor.available_times.length > 0);
}

// API Routes

// 1. Doctor Availability Lookup
app.post('/api/doctors/availability', (req, res) => {
    try {
        console.log('Doctor availability request:', req.body);

        const {
            patient_symptoms,
            specialty_needed,
            urgency_level = 'routine',
            preferred_location = 'any',
            patient_type = 'new'
        } = req.body;

        // Validate required fields
        if (!patient_symptoms) {
            return res.status(400).json({
                success: false,
                error: 'Patient symptoms are required'
            });
        }

        // Determine the appropriate specialty
        const targetSpecialty = determineSpecialty(patient_symptoms, specialty_needed);

        // Filter doctors by specialty
        let availableDoctors = hospitalData.doctors.filter(doctor => {
            const specialtyMatch = doctor.specialty === targetSpecialty || targetSpecialty === 'general_practice';
            const locationMatch = preferred_location === 'any' || doctor.location === preferred_location;
            return specialtyMatch && locationMatch;
        });

        // If no specialists found, include family medicine doctors
        if (availableDoctors.length === 0 && targetSpecialty !== 'family_medicine') {
            availableDoctors = hospitalData.doctors.filter(doctor =>
                doctor.specialty === 'family_medicine' &&
                (preferred_location === 'any' || doctor.location === preferred_location)
            );
        }

        // Filter by urgency
        availableDoctors = filterByUrgency(availableDoctors, urgency_level);

        // Format response
        const response = {
            success: true,
            matched_specialty: targetSpecialty,
            urgency_level: urgency_level,
            available_doctors: availableDoctors.slice(0, 3).map(doctor => ({
                doctor_name: doctor.name,
                specialty: doctor.specialty.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                available_times: doctor.available_times.slice(0, 4), // Limit to 4 time slots
                location: doctor.location.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                doctor_id: doctor.id
            }))
        };

        console.log('Sending response:', response);
        res.json(response);

    } catch (error) {
        console.error('Error in doctor availability:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// 2. Appointment Booking System
app.post('/api/appointments/book', (req, res) => {
    try {
        console.log('Appointment booking request:', req.body);

        const {
            patient_name,
            phone_number,
            patient_type,
            doctor_name,
            doctor_specialty,
            appointment_date,
            appointment_time,
            reason_for_visit,
            location,
            urgency_level = 'routine'
        } = req.body;

        // Validate required fields
        const requiredFields = [
            'patient_name', 'phone_number', 'patient_type',
            'doctor_name', 'appointment_date', 'appointment_time', 'reason_for_visit'
        ];

        for (const field of requiredFields) {
            if (!req.body[field]) {
                return res.status(400).json({
                    success: false,
                    error: `${field.replace('_', ' ')} is required`
                });
            }
        }

        // Find the doctor
        const doctor = hospitalData.doctors.find(d => d.name === doctor_name);
        if (!doctor) {
            return res.status(404).json({
                success: false,
                error: 'Doctor not found'
            });
        }

        // Check if the time slot is available
        const requestedDateTime = `${appointment_date} ${appointment_time}`;
        const isTimeAvailable = doctor.available_times.includes(requestedDateTime);

        if (!isTimeAvailable) {
            return res.status(409).json({
                success: false,
                error: 'Requested time slot is not available',
                available_times: doctor.available_times
            });
        }

        // Generate appointment details
        const appointmentId = `APT-${Date.now()}`;
        const confirmationCode = `HC-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

        // Create appointment record
        const appointment = {
            appointment_id: appointmentId,
            confirmation_code: confirmationCode,
            patient_name,
            phone_number,
            patient_type,
            doctor_name,
            doctor_specialty: doctor.specialty,
            appointment_date,
            appointment_time,
            reason_for_visit,
            location: doctor.location,
            urgency_level,
            status: 'confirmed',
            created_at: new Date().toISOString()
        };

        // Save appointment (in real app, save to database)
        hospitalData.appointments.push(appointment);

        // Remove the booked time slot from doctor's availability
        const timeIndex = doctor.available_times.indexOf(requestedDateTime);
        if (timeIndex > -1) {
            doctor.available_times.splice(timeIndex, 1);
        }

        // Format location name
        const formattedLocation = doctor.location.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());

        // Success response
        const response = {
            success: true,
            appointment_id: appointmentId,
            confirmation_code: confirmationCode,
            appointment_details: {
                patient: patient_name,
                doctor: doctor_name,
                specialty: doctor.specialty.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                date: appointment_date,
                time: appointment_time,
                location: `${formattedLocation} - Room ${Math.floor(Math.random() * 400) + 100}`,
                reason: reason_for_visit,
                instructions: "Please arrive 15 minutes early with valid ID, insurance card, and list of current medications."
            },
            next_steps: [
                "You will receive a confirmation SMS shortly",
                "Please arrive 15 minutes before your appointment",
                "Bring valid ID and insurance card"
            ]
        };

        console.log('Appointment booked successfully:', response);
        res.json(response);

    } catch (error) {
        console.error('Error booking appointment:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// 3. Get all appointments (for testing)
app.get('/api/appointments', (req, res) => {
    res.json({
        success: true,
        appointments: hospitalData.appointments
    });
});

// 4. Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🏥 Hospital API Server running on port ${PORT}`);
    console.log(`📡 Doctor Availability: POST http://localhost:${PORT}/api/doctors/availability`);
    console.log(`📅 Appointment Booking: POST http://localhost:${PORT}/api/appointments/book`);
    console.log(`❤️ Health Check: GET http://localhost:${PORT}/health`);
});

module.exports = app;