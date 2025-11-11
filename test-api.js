const http = require('http');

const BASE_URL = 'http://localhost:3000';

async function testEndpoint(method, path, body = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(data) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: data });
                }
            });
        });

        req.on('error', reject);
        
        if (body) {
            req.write(JSON.stringify(body));
        }
        
        req.end();
    });
}

async function runTests() {
    console.log('🧪 Testing Hospital API Endpoints\n');
    console.log('=' .repeat(50));
    
    const tests = [
        { name: 'Health Check', method: 'GET', path: '/health' },
        { name: 'API Statistics', method: 'GET', path: '/api/stats' },
        { name: 'Get All Departments', method: 'GET', path: '/api/departments' },
        { name: 'Get All Doctors', method: 'GET', path: '/api/doctors' },
        { name: 'Get Doctor Availability', method: 'GET', path: '/api/doctors/1/availability' },
        { name: 'Get All Patients', method: 'GET', path: '/api/patients' },
        { name: 'Get All Appointments', method: 'GET', path: '/api/appointments' },
        { name: 'Get Medications', method: 'GET', path: '/api/medications' },
        { name: 'Get Lab Results', method: 'GET', path: '/api/lab-results' },
        { name: 'Get Rooms', method: 'GET', path: '/api/rooms' },
        { name: 'Get Billing', method: 'GET', path: '/api/billing' },
        { name: 'Get Staff', method: 'GET', path: '/api/staff' }
    ];

    for (const test of tests) {
        try {
            const result = await testEndpoint(test.method, test.path, test.body);
            const status = result.status === 200 ? '✅' : '❌';
            console.log(`${status} ${test.name} - Status: ${result.status}`);
            if (result.data.count !== undefined) {
                console.log(`   └─ Records: ${result.data.count}`);
            }
        } catch (error) {
            console.log(`❌ ${test.name} - Error: ${error.message}`);
        }
    }
    
    console.log('\n' + '='.repeat(50));
    console.log('✅ API Testing Complete!\n');
}

// Check if server is running
console.log('⏳ Waiting for server to start...\n');
setTimeout(runTests, 2000);
