import { test, expect } from '@playwright/test';

// PUT /booking/{id} - Full update of an existing booking (requires auth token)
// Docs: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-UpdateBooking

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('PUT /booking/{id} - update a booking', async ({ request }) => {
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

  // Step 3: PUT - replace the entire booking with new data
  const response = await request.put(`${BASE_URL}/booking/${bookingid}`, {
    headers: {
      Cookie: `token=${token}`,
    },
    data: {
      firstname: 'James',
      lastname: 'Smith',
      totalprice: 222,
      depositpaid: false,
      bookingdates: {
        checkin: '2020-01-01',
        checkout: '2021-01-01',
      },
      additionalneeds: 'Lunch',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Updated booking:', body);

  expect(body.firstname).toBe('James');
  expect(body.totalprice).toBe(222);
});