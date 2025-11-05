// Test script to demonstrate all CRUD operations
// Run this after starting the server: node testAPI.js

const API_URL = 'http://localhost:5000/api/businesses';

// Test data
const testBusiness = {
  name: "Test Coffee Shop",
  category: "Cafe",
  phone: "555-9999",
  address: "999 Test Avenue"
};

async function testCRUDOperations() {
  console.log('🧪 Testing CRUD Operations...\n');

  try {
    // CREATE - Add a new business
    console.log('1️⃣ CREATE - Adding new business...');
    const createResponse = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testBusiness)
    });
    const createdBusiness = await createResponse.json();
    console.log('✅ Business created:', createdBusiness.name);
    console.log('   ID:', createdBusiness._id);
    const businessId = createdBusiness._id;

    // READ - Get all businesses
    console.log('\n2️⃣ READ - Fetching all businesses...');
    const readAllResponse = await fetch(API_URL);
    const allBusinesses = await readAllResponse.json();
    console.log(`✅ Found ${allBusinesses.length} business(es)`);
    allBusinesses.forEach((b, i) => {
      console.log(`   ${i + 1}. ${b.name} (${b.category})`);
    });

    // READ - Get single business
    console.log('\n3️⃣ READ - Fetching single business...');
    const readOneResponse = await fetch(`${API_URL}/${businessId}`);
    const singleBusiness = await readOneResponse.json();
    console.log('✅ Business details:');
    console.log('   Name:', singleBusiness.name);
    console.log('   Category:', singleBusiness.category);
    console.log('   Phone:', singleBusiness.phone);
    console.log('   Address:', singleBusiness.address);

    // UPDATE - Modify business
    console.log('\n4️⃣ UPDATE - Updating business...');
    const updatedData = {
      ...testBusiness,
      name: "Test Coffee Shop & Bakery",
      phone: "555-8888"
    };
    const updateResponse = await fetch(`${API_URL}/${businessId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    const updatedBusiness = await updateResponse.json();
    console.log('✅ Business updated:');
    console.log('   New name:', updatedBusiness.name);
    console.log('   New phone:', updatedBusiness.phone);

    // DELETE - Remove business
    console.log('\n5️⃣ DELETE - Deleting business...');
    const deleteResponse = await fetch(`${API_URL}/${businessId}`, {
      method: 'DELETE'
    });
    const deleteResult = await deleteResponse.json();
    console.log('✅ Business deleted:', deleteResult.message);

    // Verify deletion
    console.log('\n6️⃣ VERIFY - Checking if business was deleted...');
    const verifyResponse = await fetch(API_URL);
    const remainingBusinesses = await verifyResponse.json();
    const stillExists = remainingBusinesses.find(b => b._id === businessId);
    if (!stillExists) {
      console.log('✅ Confirmed: Business no longer exists in database');
    } else {
      console.log('❌ Error: Business still exists');
    }

    console.log('\n🎉 All CRUD operations completed successfully!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n⚠️ Make sure the server is running: npm run server');
  }
}

// Run the tests
testCRUDOperations();
