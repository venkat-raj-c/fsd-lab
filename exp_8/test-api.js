// Simple API test file
const http = require('http');

// Test function to make HTTP requests
function makeRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: body
                });
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

// Test the API endpoints
async function testAPI() {
    console.log('Testing Product Catalog API...\n');

    try {
        // Test health endpoint
        console.log('1. Testing health endpoint...');
        const healthResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/api/health',
            method: 'GET'
        });
        console.log(`Status: ${healthResponse.statusCode}`);
        console.log(`Response: ${healthResponse.body}\n`);

        // Test get all products endpoint
        console.log('2. Testing get all products endpoint...');
        const productsResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/api/products',
            method: 'GET'
        });
        console.log(`Status: ${productsResponse.statusCode}`);
        console.log(`Response: ${productsResponse.body}\n`);

        // Test statistics endpoint
        console.log('3. Testing statistics endpoint...');
        const statsResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/api/products/stats/summary',
            method: 'GET'
        });
        console.log(`Status: ${statsResponse.statusCode}`);
        console.log(`Response: ${statsResponse.body}\n`);

        console.log('API tests completed successfully!');

    } catch (error) {
        console.error('Error testing API:', error.message);
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    testAPI();
}

module.exports = { testAPI };
