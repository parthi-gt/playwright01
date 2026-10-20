import { test, expect } from '@playwright/test';

// POST /booking - Create a new booking
// Docs: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-CreateBooking

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('POST /booking - create a booking', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/booking`, {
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

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Created booking:', body);

  expect(body).toHaveProperty('bookingid');
  expect(body.booking.firstname).toBe('Jim');
});