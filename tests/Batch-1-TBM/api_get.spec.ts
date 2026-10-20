import { test, expect } from '@playwright/test';

// GET /booking/{id} - Fetch a single booking
// Docs: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBooking

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('GET /booking/{id} - fetch a booking', async ({ request }) => {
  // Step 1: create a booking first, so we have a valid id to fetch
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

  // Step 2: GET that booking by id
  const response = await request.get(`${BASE_URL}/booking/${bookingid}`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Fetched booking:', body);

  expect(body.firstname).toBe('Jim');
  expect(body.lastname).toBe('Brown');
});