const { test, expect, request } = require('@playwright/test');
const petData = require('../../test-data/petData.json');
const log = require('../../utils/logger');

test.describe('Store API Tests', () => {

  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    // Create a new API request context for the Store endpoints
    apiContext = await request.newContext({
      baseURL: 'https://petstore.swagger.io/v2',
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });
  });

  // 1️⃣ Place an order for a pet (Positive)
  test('Place an order for a pet - Positive', async () => {
    const response = await apiContext.post('/store/order', { data: petData.order });
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Order placed: ' + JSON.stringify(body));

    expect(body.id).toBe(petData.order.id);
    expect(body.petId).toBe(petData.order.petId);
    expect(body.status).toBe(petData.order.status);
  });

  // 2️⃣ Find purchase order by ID (Positive)
  test('Find purchase order by ID - Positive', async () => {
    const response = await apiContext.get(`/store/order/${petData.order.id}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Order fetched: ' + JSON.stringify(body));

    expect(body.id).toBe(petData.order.id);
    expect(body.petId).toBe(petData.order.petId);
  });

  // 3️⃣ Delete purchase order (Positive)
  test('Delete purchase order - Positive', async () => {
    const response = await apiContext.delete(`/store/order/${petData.order.id}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    log('Order deleted: ' + JSON.stringify(body));

    expect(body.message).toBe(petData.order.id.toString());
  });

  // 4️⃣ Find deleted order by ID (Negative)
  test('Find deleted order - Negative', async () => {
    const response = await apiContext.get(`/store/order/${petData.order.id}`);
    expect(response.status()).toBe(404); // Not Found
    log('Deleted order fetch status: ' + response.status());
  });

  // 5️⃣ Delete invalid order (Negative)
  test('Delete non-existing order - Negative', async () => {
    const response = await apiContext.delete('/store/order/99999');
    expect(response.status()).toBe(404); // Not Found
    log('Delete invalid order status: ' + response.status());
  });

});