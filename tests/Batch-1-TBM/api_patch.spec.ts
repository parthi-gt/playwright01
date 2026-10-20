import { test, expect } from '@playwright/test';

// PATCH /booking/{id} - Partial update of an existing booking (requires auth token)
// Docs: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-PartUpdateBooking

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('PATCH /booking/{id} - partially update a booking', async ({ request }) => {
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

  // Step 3: PATCH - update only firstname & lastname, rest stays unchanged
  const response = await request.patch(`${BASE_URL}/booking/${bookingid}`, {
    headers: {
      Cookie: `token=${token}`,
    },
    data: {
      firstname: 'Alex',
      lastname: 'Taylor',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Patched booking:', body);

  expect(body.firstname).toBe('Alex');
  expect(body.lastname).toBe('Taylor');
  // unchanged field should still be there
  expect(body.totalprice).toBe(111);
});