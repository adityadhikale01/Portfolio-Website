import http from 'http';
import app from './src/app.js';

const PORT = 5055;
const server = http.createServer(app);

const runTests = async () => {
  console.log('--- Starting Backend API Automated Verification Suite ---');

  server.listen(PORT, async () => {
    console.log(`Test server running on port ${PORT}`);

    try {
      const BASE = `http://127.0.0.1:${PORT}/api`;

      // 1. Test Health
      console.log('\n[Test 1] GET /api/health');
      const healthRes = await fetch(`${BASE}/health`);
      const healthData = await healthRes.json();
      console.log('Status:', healthRes.status, 'Response:', healthData);
      if (healthRes.status !== 200 || healthData.status !== 'ok') {
        throw new Error('Health check failed');
      }

      // 2. Test Get All Projects
      console.log('\n[Test 2] GET /api/projects');
      const projsRes = await fetch(`${BASE}/projects`);
      const projsData = await projsRes.json();
      console.log('Status:', projsRes.status, 'Count:', projsData.count);
      if (projsRes.status !== 200 || !Array.isArray(projsData.data) || projsData.count === 0) {
        throw new Error('Get projects failed');
      }

      // 3. Test Get Featured Projects
      console.log('\n[Test 3] GET /api/projects/featured');
      const featRes = await fetch(`${BASE}/projects/featured`);
      const featData = await featRes.json();
      console.log('Status:', featRes.status, 'Featured Count:', featData.count);
      if (featRes.status !== 200 || featData.count === 0) {
        throw new Error('Get featured projects failed');
      }

      // 4. Test Single Project Slug
      const sampleSlug = projsData.data[0].slug;
      console.log(`\n[Test 4] GET /api/projects/${sampleSlug}`);
      const slugRes = await fetch(`${BASE}/projects/${sampleSlug}`);
      const slugData = await slugRes.json();
      console.log('Status:', slugRes.status, 'Title:', slugData.data.title);
      if (slugRes.status !== 200 || slugData.data.slug !== sampleSlug) {
        throw new Error('Get single project failed');
      }

      // 5. Test 404 for Unknown Project
      console.log('\n[Test 5] GET /api/projects/non-existent-slug');
      const missingRes = await fetch(`${BASE}/projects/non-existent-slug`);
      console.log('Status (expected 404):', missingRes.status);
      if (missingRes.status !== 404) {
        throw new Error('Expected 404 for missing project slug');
      }

      // 6. Test Contact Form Validation Error
      console.log('\n[Test 6] POST /api/contact (empty payload)');
      const badContactRes = await fetch(`${BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const badContactData = await badContactRes.json();
      console.log('Status (expected 400):', badContactRes.status, 'Errors:', badContactData.errors);
      if (badContactRes.status !== 400 || !badContactData.errors) {
        throw new Error('Contact validation failed to catch empty fields');
      }

      // 7. Test Contact Form Successful Submission
      console.log('\n[Test 7] POST /api/contact (valid payload)');
      const goodContactRes = await fetch(`${BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jane Doe',
          email: 'jane.doe@example.com',
          subject: 'Engineering Opportunity Inquiry',
          message: 'Hello! I am reaching out to discuss an engineering position on our platform team.'
        })
      });
      const goodContactData = await goodContactRes.json();
      console.log('Status (expected 201):', goodContactRes.status, 'Message:', goodContactData.message);
      if (goodContactRes.status !== 201 || !goodContactData.success) {
        throw new Error('Valid contact submission failed');
      }

      // 8. Test Admin Login (Invalid Password)
      console.log('\n[Test 8] POST /api/admin/auth/login (bad password)');
      const badLoginRes = await fetch(`${BASE}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@portfolio.local',
          password: 'WrongPassword999'
        })
      });
      console.log('Status (expected 401):', badLoginRes.status);
      if (badLoginRes.status !== 401) {
        throw new Error('Admin login allowed invalid password');
      }

      // 9. Test Admin Login (Valid Credentials)
      console.log('\n[Test 9] POST /api/admin/auth/login (valid credentials)');
      const goodLoginRes = await fetch(`${BASE}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@portfolio.local',
          password: 'AdminSecurePass123!'
        })
      });
      const goodLoginData = await goodLoginRes.json();
      console.log('Status (expected 200):', goodLoginRes.status, 'Received Token:', Boolean(goodLoginData.token));
      if (goodLoginRes.status !== 200 || !goodLoginData.token) {
        throw new Error('Admin login failed with valid credentials');
      }

      const adminToken = goodLoginData.token;

      // 10. Test Protected Admin Messages Route
      console.log('\n[Test 10] GET /api/admin/messages (with Bearer token)');
      const messagesRes = await fetch(`${BASE}/admin/messages`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      const messagesData = await messagesRes.json();
      console.log('Status (expected 200):', messagesRes.status, 'Total messages in inbox:', messagesData.count);
      if (messagesRes.status !== 200 || !Array.isArray(messagesData.data)) {
        throw new Error('Admin messages retrieval failed');
      }

      // Verify the contact message submitted in Test 7 is present
      const submittedMsg = messagesData.data.find(m => m.email === 'jane.doe@example.com');
      if (!submittedMsg) {
        throw new Error('Submitted contact message not found in admin messages list');
      }
      console.log('Found submitted message in inbox:', submittedMsg._id, submittedMsg.subject);

      console.log('\n======================================================');
      console.log('✓ ALL 10 BACKEND TESTS PASSED SUCCESSFULLY!');
      console.log('======================================================\n');

      server.close(() => process.exit(0));
    } catch (err) {
      console.error('\n❌ Test Suite Failed:', err.message);
      server.close(() => process.exit(1));
    }
  });
};

runTests();
