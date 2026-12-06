/**
 * get.spec.ts
 * -----------
 * WHAT: Tests for the HTTP GET method.
 *
 * GET = READ / FETCH data from the server. It does NOT change anything.
 *       Real-life example: opening your profile page, or viewing your order list.
 *
 * A GET request has NO body. Any extra info is sent in the URL itself:
 *   - Path parameter:  /booking/4946               (which ONE item we want)
 *   - Query parameter: /booking?firstname=Parthi   (filter / search)
 *
 * Endpoints used in this file:
 *   GET /booking                 -> list of all booking IDs
 *   GET /booking/{id}            -> one booking's full details
 *   GET /booking?firstname=..    -> search bookings by name
 */

import { test, expect } from '@playwright/test';
import { BASE_URL, HEADERS, sampleBooking, createBooking } from './helpers';

test.describe('GET - read bookings', () => {

  // Variable to remember the ID of the booking we create in beforeAll.
  // Declared here (outside the tests) so ALL tests in this group can use it.
  let bookingId: number;

  /**
   * beforeAll = runs ONCE before all the tests in this describe block.
   * WHY: To read a booking, a booking must exist first. So we create our own
   *      fresh booking and save its ID. This makes the file independent -
   *      it does not depend on post.spec.ts or any other file.
   */
  test.beforeAll(async ({ request }) => {
    bookingId = await createBooking(request);
  });

  /**
   * TEST 1: Get ALL bookings
   * WHY: Check that the "list" endpoint works and returns data in the right shape.
   */
  test('GET - all booking ids', async ({ request }) => {
    // GET has no body - only the URL and headers.
    const response = await request.get(`${BASE_URL}/booking`, { headers: HEADERS });

    // 200 = OK
    expect(response.status()).toBe(200);

    // The reply is an ARRAY like: [ { "bookingid": 1 }, { "bookingid": 2 }, ... ]
    const body = await response.json();
    console.log('Total bookings:', body.length);

    // There should be at least one booking (we just created one).
    expect(body.length).toBeGreaterThan(0);

    // Check the structure: each item must have a "bookingid" field.
    expect(body[0]).toHaveProperty('bookingid');
  });

  /**
   * TEST 2: Get ONE booking by its ID (path parameter)
   * WHY: The most common GET - fetch details of a single record and verify
   *      the server returns the correct data.
   */
  test('GET - single booking by id', async ({ request }) => {
    // The ID is put directly in the URL path: /booking/4946
    const response = await request.get(`${BASE_URL}/booking/${bookingId}`, { headers: HEADERS });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('GET response:', body);

    // The data we read back must match the data we created.
    expect(body).toEqual(sampleBooking);
  });

  /**
   * TEST 3: Search bookings by name (query parameters)
   * WHY: Shows how to send filters with GET.
   *
   * "params" = Playwright adds these to the URL for us, so the final URL becomes:
   *   https://restful-booker.herokuapp.com/booking?firstname=Parthi&lastname=GT
   * This is cleaner and safer than building the string by hand
   * (Playwright also encodes special characters like spaces correctly).
   */
  test('GET - search bookings by name (query params)', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/booking`, {
      headers: HEADERS,
      params: { firstname: sampleBooking.firstname, lastname: sampleBooking.lastname },
    });

    expect(response.status()).toBe(200);

    // The reply is a list of { bookingid } objects.
    // .map(...) turns it into a simple list of numbers: [4946, 4950, ...]
    const ids = (await response.json()).map((b: { bookingid: number }) => b.bookingid);

    // Our booking must be in the search results.
    expect(ids).toContain(bookingId);
  });

  /**
   * TEST 4: Get a booking that does NOT exist (NEGATIVE test)
   * WHY: Make sure the API correctly says "not found" instead of crashing
   *      or returning wrong data.
   * 404 = Not Found
   */
  test('GET - invalid id returns 404 (negative test)', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/booking/99999999`, { headers: HEADERS });
    expect(response.status()).toBe(404);
  });
});
