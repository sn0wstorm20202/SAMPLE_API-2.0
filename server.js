const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Neon Database Connection
const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_aL0hEmtJ1dwg@ep-purple-forest-ah2ty3hr-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require',
    ssl: {
        require: true,
        rejectUnauthorized: false
    }
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Error connecting to Neon database:', err.stack);
    } else {
        console.log('✅ Successfully connected to Neon database');
        release();
    }
});

// ============================================
// DEPARTMENTS ENDPOINTS
// ============================================

// Get all departments
app.get('/api/departments', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM departments ORDER BY name');
        res.json({
            success: true,
            count: result.rows.length,
            departments: result.rows
        });
    } catch (error) {
        console.error('Error fetching departments:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch departments' });
    }
});

// Get department by ID
app.get('/api/departments/:id', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM departments WHERE id = $1', [req.params.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Department not found' });
        }
        res.json({ success: true, department: result.rows[0] });
    } catch (error) {
        console.error('Error fetching department:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch department' });
    }
});

// ============================================
// DOCTORS ENDPOINTS
// ============================================

// Get all doctors
app.get('/api/doctors', async (req, res) => {
    try {
        const { specialty, location, available } = req.query;
        let query = `
            SELECT d.*, dep.name as department_name 
            FROM doctors d 
            LEFT JOIN departments dep ON d.department_id = dep.id 
            WHERE 1=1
        `;
        const params = [];
        
        if (specialty) {
            params.push(specialty);
            query += ` AND d.specialty ILIKE $${params.length}`;
        }
        if (location) {
            params.push(location);
            query += ` AND d.location ILIKE $${params.length}`;
        }
        if (available) {
            params.push(available === 'true');
            query += ` AND d.available = $${params.length}`;
        }
        
        query += ' ORDER BY d.name';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            doctors: result.rows
        });
    } catch (error) {
        console.error('Error fetching doctors:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch doctors' });
    }
});

// Get doctor by ID
app.get('/api/doctors/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT d.*, dep.name as department_name 
            FROM doctors d 
            LEFT JOIN departments dep ON d.department_id = dep.id 
            WHERE d.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Doctor not found' });
        }
        res.json({ success: true, doctor: result.rows[0] });
    } catch (error) {
        console.error('Error fetching doctor:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch doctor' });
    }
});

// Get doctor availability
app.get('/api/doctors/:id/availability', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM doctor_availability 
            WHERE doctor_id = $1 AND is_booked = false 
            AND available_date >= CURRENT_DATE 
            ORDER BY available_date, available_time
        `, [req.params.id]);
        
        res.json({
            success: true,
            count: result.rows.length,
            availability: result.rows
        });
    } catch (error) {
        console.error('Error fetching availability:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch availability' });
    }
});

// Search doctors by specialty and symptoms
app.post('/api/doctors/search', async (req, res) => {
    try {
        const { symptoms, specialty, location, urgency } = req.body;
        
        let query = `
            SELECT DISTINCT d.*, dep.name as department_name,
            (SELECT COUNT(*) FROM doctor_availability da 
             WHERE da.doctor_id = d.id AND da.is_booked = false 
             AND da.available_date >= CURRENT_DATE) as available_slots
            FROM doctors d
            LEFT JOIN departments dep ON d.department_id = dep.id
            WHERE d.available = true
        `;
        const params = [];
        
        if (specialty) {
            params.push(`%${specialty}%`);
            query += ` AND d.specialty ILIKE $${params.length}`;
        }
        if (location) {
            params.push(`%${location}%`);
            query += ` AND d.location ILIKE $${params.length}`;
        }
        
        query += ' ORDER BY d.rating DESC, d.experience_years DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            doctors: result.rows,
            search_criteria: { symptoms, specialty, location, urgency }
        });
    } catch (error) {
        console.error('Error searching doctors:', error);
        res.status(500).json({ success: false, error: 'Failed to search doctors' });
    }
});

// ============================================
// PATIENTS ENDPOINTS
// ============================================

// Get all patients
app.get('/api/patients', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.*, ip.name as insurance_provider_name 
            FROM patients p 
            LEFT JOIN insurance_providers ip ON p.insurance_provider_id = ip.id 
            ORDER BY p.name
        `);
        res.json({
            success: true,
            count: result.rows.length,
            patients: result.rows
        });
    } catch (error) {
        console.error('Error fetching patients:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch patients' });
    }
});

// Get patient by ID
app.get('/api/patients/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.*, ip.name as insurance_provider_name 
            FROM patients p 
            LEFT JOIN insurance_providers ip ON p.insurance_provider_id = ip.id 
            WHERE p.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Patient not found' });
        }
        res.json({ success: true, patient: result.rows[0] });
    } catch (error) {
        console.error('Error fetching patient:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch patient' });
    }
});

// Search patient by phone
app.get('/api/patients/phone/:phone', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.*, ip.name as insurance_provider_name 
            FROM patients p 
            LEFT JOIN insurance_providers ip ON p.insurance_provider_id = ip.id 
            WHERE p.phone = $1
        `, [req.params.phone]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Patient not found' });
        }
        res.json({ success: true, patient: result.rows[0] });
    } catch (error) {
        console.error('Error fetching patient:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch patient' });
    }
});

// Create new patient
app.post('/api/patients', async (req, res) => {
    try {
        const { name, date_of_birth, gender, blood_group, phone, email, address, emergency_contact, insurance_provider_id, insurance_policy_number, allergies, chronic_conditions } = req.body;
        
        const result = await pool.query(`
            INSERT INTO patients (name, date_of_birth, gender, blood_group, phone, email, address, emergency_contact, insurance_provider_id, insurance_policy_number, allergies, chronic_conditions)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
            RETURNING *
        `, [name, date_of_birth, gender, blood_group, phone, email, address, emergency_contact, insurance_provider_id, insurance_policy_number, allergies, chronic_conditions]);
        
        res.status(201).json({
            success: true,
            message: 'Patient created successfully',
            patient: result.rows[0]
        });
    } catch (error) {
        console.error('Error creating patient:', error);
        res.status(500).json({ success: false, error: 'Failed to create patient' });
    }
});

// ============================================
// APPOINTMENTS ENDPOINTS
// ============================================

// Get all appointments
app.get('/api/appointments', async (req, res) => {
    try {
        const { status, date } = req.query;
        let query = `
            SELECT a.*, 
                   p.name as patient_name, p.phone as patient_phone,
                   d.name as doctor_name, d.specialty as doctor_specialty
            FROM appointments a
            LEFT JOIN patients p ON a.patient_id = p.id
            LEFT JOIN doctors d ON a.doctor_id = d.id
            WHERE 1=1
        `;
        const params = [];
        
        if (status) {
            params.push(status);
            query += ` AND a.status = $${params.length}`;
        }
        if (date) {
            params.push(date);
            query += ` AND a.appointment_date = $${params.length}`;
        }
        
        query += ' ORDER BY a.appointment_date DESC, a.appointment_time DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            appointments: result.rows
        });
    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch appointments' });
    }
});

// Get appointment by ID
app.get('/api/appointments/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT a.*, 
                   p.name as patient_name, p.phone as patient_phone, p.email as patient_email,
                   d.name as doctor_name, d.specialty as doctor_specialty, d.location as doctor_location
            FROM appointments a
            LEFT JOIN patients p ON a.patient_id = p.id
            LEFT JOIN doctors d ON a.doctor_id = d.id
            WHERE a.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Appointment not found' });
        }
        res.json({ success: true, appointment: result.rows[0] });
    } catch (error) {
        console.error('Error fetching appointment:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch appointment' });
    }
});

// Get appointment by confirmation code
app.get('/api/appointments/confirmation/:code', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT a.*, 
                   p.name as patient_name, p.phone as patient_phone,
                   d.name as doctor_name, d.specialty as doctor_specialty, d.location as doctor_location
            FROM appointments a
            LEFT JOIN patients p ON a.patient_id = p.id
            LEFT JOIN doctors d ON a.doctor_id = d.id
            WHERE a.confirmation_code = $1
        `, [req.params.code]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Appointment not found' });
        }
        res.json({ success: true, appointment: result.rows[0] });
    } catch (error) {
        console.error('Error fetching appointment:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch appointment' });
    }
});

// Book appointment
app.post('/api/appointments/book', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        
        const { patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, urgency_level = 'routine', notes } = req.body;
        
        // Check if patient exists
        const patientCheck = await client.query('SELECT * FROM patients WHERE id = $1', [patient_id]);
        if (patientCheck.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ success: false, error: 'Patient not found' });
        }
        
        // Check if doctor exists
        const doctorCheck = await client.query('SELECT * FROM doctors WHERE id = $1', [doctor_id]);
        if (doctorCheck.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ success: false, error: 'Doctor not found' });
        }
        
        // Check availability
        const availCheck = await client.query(`
            SELECT * FROM doctor_availability 
            WHERE doctor_id = $1 AND available_date = $2 AND available_time = $3 AND is_booked = false
        `, [doctor_id, appointment_date, appointment_time]);
        
        if (availCheck.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(409).json({ success: false, error: 'Time slot not available' });
        }
        
        // Generate IDs
        const appointment_id = `APT-${Date.now()}`;
        const confirmation_code = `HC-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        
        // Create appointment
        const result = await client.query(`
            INSERT INTO appointments (appointment_id, confirmation_code, patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, urgency_level, notes)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING *
        `, [appointment_id, confirmation_code, patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, urgency_level, notes]);
        
        // Mark time slot as booked
        await client.query(`
            UPDATE doctor_availability 
            SET is_booked = true 
            WHERE id = $1
        `, [availCheck.rows[0].id]);
        
        await client.query('COMMIT');
        
        // Get complete appointment details
        const appointmentDetails = await pool.query(`
            SELECT a.*, 
                   p.name as patient_name, p.phone as patient_phone,
                   d.name as doctor_name, d.specialty as doctor_specialty, d.location as doctor_location
            FROM appointments a
            LEFT JOIN patients p ON a.patient_id = p.id
            LEFT JOIN doctors d ON a.doctor_id = d.id
            WHERE a.id = $1
        `, [result.rows[0].id]);
        
        res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            appointment: appointmentDetails.rows[0]
        });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error booking appointment:', error);
        res.status(500).json({ success: false, error: 'Failed to book appointment' });
    } finally {
        client.release();
    }
});

// Cancel appointment
app.put('/api/appointments/:id/cancel', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        
        // Get appointment details
        const appointment = await client.query('SELECT * FROM appointments WHERE id = $1', [req.params.id]);
        if (appointment.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ success: false, error: 'Appointment not found' });
        }
        
        // Update appointment status
        await client.query(`UPDATE appointments SET status = 'cancelled' WHERE id = $1`, [req.params.id]);
        
        // Free up the time slot
        await client.query(`
            UPDATE doctor_availability 
            SET is_booked = false 
            WHERE doctor_id = $1 AND available_date = $2 AND available_time = $3
        `, [appointment.rows[0].doctor_id, appointment.rows[0].appointment_date, appointment.rows[0].appointment_time]);
        
        await client.query('COMMIT');
        
        res.json({
            success: true,
            message: 'Appointment cancelled successfully'
        });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error cancelling appointment:', error);
        res.status(500).json({ success: false, error: 'Failed to cancel appointment' });
    } finally {
        client.release();
    }
});

// ============================================
// MEDICAL RECORDS ENDPOINTS
// ============================================

// Get all medical records
app.get('/api/medical-records', async (req, res) => {
    try {
        const { patient_id } = req.query;
        let query = `
            SELECT mr.*, 
                   p.name as patient_name,
                   d.name as doctor_name
            FROM medical_records mr
            LEFT JOIN patients p ON mr.patient_id = p.id
            LEFT JOIN doctors d ON mr.doctor_id = d.id
            WHERE 1=1
        `;
        const params = [];
        
        if (patient_id) {
            params.push(patient_id);
            query += ` AND mr.patient_id = $${params.length}`;
        }
        
        query += ' ORDER BY mr.visit_date DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            records: result.rows
        });
    } catch (error) {
        console.error('Error fetching medical records:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch medical records' });
    }
});

// Get medical record by ID
app.get('/api/medical-records/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT mr.*, 
                   p.name as patient_name, p.date_of_birth, p.blood_group,
                   d.name as doctor_name, d.specialty as doctor_specialty
            FROM medical_records mr
            LEFT JOIN patients p ON mr.patient_id = p.id
            LEFT JOIN doctors d ON mr.doctor_id = d.id
            WHERE mr.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Medical record not found' });
        }
        res.json({ success: true, record: result.rows[0] });
    } catch (error) {
        console.error('Error fetching medical record:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch medical record' });
    }
});

// ============================================
// MEDICATIONS ENDPOINTS
// ============================================

// Get all medications
app.get('/api/medications', async (req, res) => {
    try {
        const { search, in_stock } = req.query;
        let query = 'SELECT * FROM medications WHERE 1=1';
        const params = [];
        
        if (search) {
            params.push(`%${search}%`);
            query += ` AND (name ILIKE $${params.length} OR generic_name ILIKE $${params.length})`;
        }
        if (in_stock === 'true') {
            query += ' AND stock_quantity > 0';
        }
        
        query += ' ORDER BY name';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            medications: result.rows
        });
    } catch (error) {
        console.error('Error fetching medications:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch medications' });
    }
});

// Get medication by ID
app.get('/api/medications/:id', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM medications WHERE id = $1', [req.params.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Medication not found' });
        }
        res.json({ success: true, medication: result.rows[0] });
    } catch (error) {
        console.error('Error fetching medication:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch medication' });
    }
});

// ============================================
// PRESCRIPTIONS ENDPOINTS
// ============================================

// Get all prescriptions
app.get('/api/prescriptions', async (req, res) => {
    try {
        const { patient_id, status } = req.query;
        let query = `
            SELECT pr.*, 
                   p.name as patient_name,
                   d.name as doctor_name,
                   m.name as medication_name, m.generic_name
            FROM prescriptions pr
            LEFT JOIN patients p ON pr.patient_id = p.id
            LEFT JOIN doctors d ON pr.doctor_id = d.id
            LEFT JOIN medications m ON pr.medication_id = m.id
            WHERE 1=1
        `;
        const params = [];
        
        if (patient_id) {
            params.push(patient_id);
            query += ` AND pr.patient_id = $${params.length}`;
        }
        if (status) {
            params.push(status);
            query += ` AND pr.status = $${params.length}`;
        }
        
        query += ' ORDER BY pr.prescribed_date DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            prescriptions: result.rows
        });
    } catch (error) {
        console.error('Error fetching prescriptions:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch prescriptions' });
    }
});

// ============================================
// LAB RESULTS ENDPOINTS
// ============================================

// Get all lab results
app.get('/api/lab-results', async (req, res) => {
    try {
        const { patient_id, status } = req.query;
        let query = `
            SELECT lr.*, 
                   p.name as patient_name,
                   d.name as doctor_name
            FROM lab_results lr
            LEFT JOIN patients p ON lr.patient_id = p.id
            LEFT JOIN doctors d ON lr.doctor_id = d.id
            WHERE 1=1
        `;
        const params = [];
        
        if (patient_id) {
            params.push(patient_id);
            query += ` AND lr.patient_id = $${params.length}`;
        }
        if (status) {
            params.push(status);
            query += ` AND lr.status = $${params.length}`;
        }
        
        query += ' ORDER BY lr.test_date DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            lab_results: result.rows
        });
    } catch (error) {
        console.error('Error fetching lab results:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch lab results' });
    }
});

// Get lab result by ID
app.get('/api/lab-results/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT lr.*, 
                   p.name as patient_name, p.date_of_birth, p.gender,
                   d.name as doctor_name
            FROM lab_results lr
            LEFT JOIN patients p ON lr.patient_id = p.id
            LEFT JOIN doctors d ON lr.doctor_id = d.id
            WHERE lr.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Lab result not found' });
        }
        res.json({ success: true, lab_result: result.rows[0] });
    } catch (error) {
        console.error('Error fetching lab result:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch lab result' });
    }
});

// ============================================
// ROOMS ENDPOINTS
// ============================================

// Get all rooms
app.get('/api/rooms', async (req, res) => {
    try {
        const { status, room_type } = req.query;
        let query = `
            SELECT r.*, d.name as department_name 
            FROM rooms r
            LEFT JOIN departments d ON r.department_id = d.id
            WHERE 1=1
        `;
        const params = [];
        
        if (status) {
            params.push(status);
            query += ` AND r.status = $${params.length}`;
        }
        if (room_type) {
            params.push(room_type);
            query += ` AND r.room_type = $${params.length}`;
        }
        
        query += ' ORDER BY r.room_number';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            rooms: result.rows
        });
    } catch (error) {
        console.error('Error fetching rooms:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch rooms' });
    }
});

// Get available rooms
app.get('/api/rooms/available', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT r.*, d.name as department_name 
            FROM rooms r
            LEFT JOIN departments d ON r.department_id = d.id
            WHERE r.status = 'available'
            ORDER BY r.room_type, r.room_number
        `);
        res.json({
            success: true,
            count: result.rows.length,
            rooms: result.rows
        });
    } catch (error) {
        console.error('Error fetching available rooms:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch available rooms' });
    }
});

// ============================================
// BILLING ENDPOINTS
// ============================================

// Get all bills
app.get('/api/billing', async (req, res) => {
    try {
        const { patient_id, payment_status } = req.query;
        let query = `
            SELECT b.*, 
                   p.name as patient_name, p.phone as patient_phone
            FROM billing b
            LEFT JOIN patients p ON b.patient_id = p.id
            WHERE 1=1
        `;
        const params = [];
        
        if (patient_id) {
            params.push(patient_id);
            query += ` AND b.patient_id = $${params.length}`;
        }
        if (payment_status) {
            params.push(payment_status);
            query += ` AND b.payment_status = $${params.length}`;
        }
        
        query += ' ORDER BY b.bill_date DESC';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            bills: result.rows
        });
    } catch (error) {
        console.error('Error fetching bills:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch bills' });
    }
});

// Get bill by ID
app.get('/api/billing/:id', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT b.*, 
                   p.name as patient_name, p.phone as patient_phone, p.email as patient_email,
                   a.appointment_date, a.reason_for_visit
            FROM billing b
            LEFT JOIN patients p ON b.patient_id = p.id
            LEFT JOIN appointments a ON b.appointment_id = a.id
            WHERE b.id = $1
        `, [req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Bill not found' });
        }
        res.json({ success: true, bill: result.rows[0] });
    } catch (error) {
        console.error('Error fetching bill:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch bill' });
    }
});

// ============================================
// STAFF ENDPOINTS
// ============================================

// Get all staff
app.get('/api/staff', async (req, res) => {
    try {
        const { role, shift } = req.query;
        let query = `
            SELECT s.*, d.name as department_name 
            FROM staff s
            LEFT JOIN departments d ON s.department_id = d.id
            WHERE 1=1
        `;
        const params = [];
        
        if (role) {
            params.push(role);
            query += ` AND s.role = $${params.length}`;
        }
        if (shift) {
            params.push(shift);
            query += ` AND s.shift = $${params.length}`;
        }
        
        query += ' ORDER BY s.name';
        
        const result = await pool.query(query, params);
        res.json({
            success: true,
            count: result.rows.length,
            staff: result.rows
        });
    } catch (error) {
        console.error('Error fetching staff:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch staff' });
    }
});

// ============================================
// INSURANCE PROVIDERS ENDPOINTS
// ============================================

// Get all insurance providers
app.get('/api/insurance-providers', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM insurance_providers ORDER BY name');
        res.json({
            success: true,
            count: result.rows.length,
            providers: result.rows
        });
    } catch (error) {
        console.error('Error fetching insurance providers:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch insurance providers' });
    }
});

// ============================================
// UTILITY ENDPOINTS
// ============================================

// Health check
app.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: 'connected'
    });
});

// Get API summary statistics
app.get('/api/stats', async (req, res) => {
    try {
        const [doctors, patients, appointments, departments] = await Promise.all([
            pool.query('SELECT COUNT(*) FROM doctors'),
            pool.query('SELECT COUNT(*) FROM patients'),
            pool.query('SELECT COUNT(*) FROM appointments'),
            pool.query('SELECT COUNT(*) FROM departments')
        ]);
        
        res.json({
            success: true,
            statistics: {
                total_doctors: parseInt(doctors.rows[0].count),
                total_patients: parseInt(patients.rows[0].count),
                total_appointments: parseInt(appointments.rows[0].count),
                total_departments: parseInt(departments.rows[0].count)
            }
        });
    } catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch statistics' });
    }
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
    console.log(`\n🏥 Hospital API Server running on port ${PORT}`);
    console.log(`📡 API Base URL: http://localhost:${PORT}`);
    console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
    console.log(`📊 API Stats: http://localhost:${PORT}/api/stats`);
    console.log(`\n✅ Ready for voice agent integration!\n`);
});

module.exports = app;
