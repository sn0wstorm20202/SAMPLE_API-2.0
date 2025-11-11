const { Pool } = require('pg');
const fs = require('fs');

// Neon Database Connection
const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_aL0hEmtJ1dwg@ep-purple-forest-ah2ty3hr-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require',
    ssl: {
        require: true,
        rejectUnauthorized: false
    }
});

async function setupDatabase() {
    console.log('🔧 Starting database setup...\n');
    
    try {
        // Read SQL file
        const sql = fs.readFileSync('./database-setup.sql', 'utf8');
        
        console.log('📡 Connecting to Neon database...');
        const client = await pool.connect();
        console.log('✅ Connected successfully!\n');
        
        console.log('🗄️  Executing SQL script...');
        await client.query(sql);
        console.log('✅ Database schema created!\n');
        
        console.log('📊 Verifying data...');
        
        // Check counts
        const checks = [
            { name: 'Departments', query: 'SELECT COUNT(*) FROM departments' },
            { name: 'Doctors', query: 'SELECT COUNT(*) FROM doctors' },
            { name: 'Patients', query: 'SELECT COUNT(*) FROM patients' },
            { name: 'Appointments', query: 'SELECT COUNT(*) FROM appointments' },
            { name: 'Medications', query: 'SELECT COUNT(*) FROM medications' },
            { name: 'Medical Records', query: 'SELECT COUNT(*) FROM medical_records' },
            { name: 'Lab Results', query: 'SELECT COUNT(*) FROM lab_results' },
            { name: 'Rooms', query: 'SELECT COUNT(*) FROM rooms' },
            { name: 'Staff', query: 'SELECT COUNT(*) FROM staff' },
            { name: 'Billing', query: 'SELECT COUNT(*) FROM billing' }
        ];
        
        for (const check of checks) {
            const result = await client.query(check.query);
            const count = parseInt(result.rows[0].count);
            console.log(`   ✓ ${check.name}: ${count} records`);
        }
        
        client.release();
        
        console.log('\n🎉 Database setup completed successfully!');
        console.log('🚀 You can now start the API server with: npm start\n');
        
    } catch (error) {
        console.error('❌ Error setting up database:', error.message);
        console.error('\nDetails:', error);
    } finally {
        await pool.end();
    }
}

setupDatabase();
