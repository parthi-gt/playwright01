import { test, expect } from '@playwright/test';

// DELETE /booking/{id} - Delete an existing booking (requires auth token)
// Docs: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-DeleteBooking

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('DELETE /booking/{id} - delete a booking', async ({ request }) => {
  // Step 1: create a booking first
  const createResponse = await request.post(`${BASE_URL}/booking`, {
    data: {
      firstname: 'Jim',
      lastname: 'Brown',
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: '2018-01-01',
        checkout: '2019-01-01',
      },
      additionalneeds: 'Breakfast',
    },
  });
  const { bookingid } = await createResponse.json();

  // Step 2: authenticate to get a token (needed for PUT/PATCH/DELETE)
  const authResponse = await request.post(`${BASE_URL}/auth`, {
    data: {
      username: 'admin',
      password: 'password123',
    },
  });
  const { token } = await authResponse.json();

  // Step 3: DELETE the booking
  const response = await request.delete(`${BASE_URL}/booking/${bookingid}`, {
    headers: {
      Cookie: `token=${token}`,
    },
  });

  expect(response.status()).toBe(201); // restful-booker returns 201 on successful delete

  // Step 4: confirm it's gone - GET should now return 404
  const getResponse = await request.get(`${BASE_URL}/booking/${bookingid}`);
  expect(getResponse.status()).toBe(404);

  console.log(`Booking ${bookingid} deleted successfully`);
});