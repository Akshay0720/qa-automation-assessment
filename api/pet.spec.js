const { test, expect, request } = require('@playwright/test');
const petData = require('../../test-data/petData.json');
const log = require('../../utils/logger');

test.describe('Pet API Tests', () => {

  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    // Create a new API request context
    apiContext = await request.newContext({
      baseURL: 'https://petstore.swagger.io/v2',
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });
  });

  // 1️⃣ Add a new pet - Positive
  test('Add a new pet - Positive', async () => {
    const response = await apiContext.post('/pet', { data: petData.pet });
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Pet added: ' + JSON.stringify(body));

    expect(body.id).toBe(petData.pet.id);
    expect(body.name).toBe(petData.pet.name);
    expect(body.status).toBe(petData.pet.status);
  });

  // 2️⃣ Update an existing pet
  test('Update existing pet', async () => {
    const updatedPet = { ...petData.pet, name: 'TommyUpdated' };
    const response = await apiContext.put('/pet', { data: updatedPet });
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Pet updated: ' + JSON.stringify(body));

    expect(body.name).toBe('TommyUpdated');
  });

  // 3️⃣ Find pet by ID
  test('Find pet by ID', async () => {
    const response = await apiContext.get(`/pet/${petData.pet.id}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Pet fetched: ' + JSON.stringify(body));

    expect(body.id).toBe(petData.pet.id);
    expect(body.name).toBe('TommyUpdated'); // After update
  });

  // 4️⃣ Delete pet
  test('Delete pet', async () => {
    const response = await apiContext.delete(`/pet/${petData.pet.id}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Pet deleted: ' + JSON.stringify(body));

    expect(body.message).toBe(petData.pet.id.toString());
  });

  // 5️⃣ Negative Test: Add invalid pet
  test('Add invalid pet - Negative', async () => {
    const response = await apiContext.post('/pet', { data: petData.invalidPet });
    expect([400, 405]).toContain(response.status()); // Swagger may return 400 or 405
    log('Invalid pet response status: ' + response.status());
  });

  // 6️⃣ Negative Test: Find deleted pet
  test('Find deleted pet - Negative', async () => {
    const response = await apiContext.get(`/pet/${petData.pet.id}`);
    expect(response.status()).toBe(404);
    log('Deleted pet fetch status: ' + response.status());
  });

});