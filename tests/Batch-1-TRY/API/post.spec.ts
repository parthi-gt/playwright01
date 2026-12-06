/**
 * post.spec.ts
 * ------------
 * WHAT: Tests for the HTTP POST method.
 *
 * POST = CREATE something new on the server.
 *        Real-life example: filling a sign-up form and clicking "Submit",
 *        or placing a new order on Amazon.
 *
 * In POST we send a "body" (the data) to the server, and the server saves it
 * and usually replies with the newly created item + its new ID.
 *
 * Endpoints used in this file:
 *   POST /booking  -> create a new hotel booking
 *   POST /auth     -> log in and get a token
 */

// test   = used to write a test case
// expect = used to check (assert) that the result is what we want
import { test, expect } from '@playwright/test';

// Import shared values from helpers.ts (see that file for details)
import { BASE_URL, HEADERS, sampleBooking } from './helpers';

// test.describe = a GROUP of related tests. It just keeps the report organised.
test.describe('POST - create booking', () => {

  /**
   * TEST 1: Create a new booking
   * WHY: This is the main "happy path" - check that the API can create data
   *      and returns exactly what we sent.
   *
   * { request } = Playwright's built-in API client (a "fixture").
   *               Playwright gives it to us automatically - no browser is opened.
   *               It is used to send GET / POST / PUT / PATCH / DELETE calls.
   */
  test('POST - create a new booking', async ({ request }) => {

    // Send the POST request.
    // 1st argument = the URL
    // 2nd argument = options: headers + data (the body we are sending)
    const response = await request.post(`${BASE_URL}/booking`, {
      headers: HEADERS,
      data: sampleBooking,
    });

    // CHECK 1: status code 200 = OK, the request was successful.
    expect(response.status()).toBe(200);

    // Convert the reply from JSON text into a JavaScript object so we can read its fields.
    const body = await response.json();

    // Print the reply in the terminal - helpful for learning and debugging.
    console.log('POST response:', body);

    // CHECK 2: The server gave the new booking an ID, and it is a positive number.
    expect(body.bookingid).toBeGreaterThan(0);

    // CHECK 3: The saved booking is exactly the same as what we sent.
    // toEqual compares every field, including the nested bookingdates object.
    expect(body.booking).toEqual(sampleBooking);
  });

  /**
   * TEST 2: Generate an auth token (login)
   * WHY: POST is not only for "creating records" - it is also used to send
   *      sensitive data like a username and password. We use POST (not GET) because
   *      GET would put the password in the URL, where it can be seen and logged.
   */
  test('POST - generate auth token', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/auth`, {
      headers: HEADERS,
      data: { username: 'admin', password: 'password123' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('Token:', body.token);

    // toBeTruthy = the value exists and is not empty / undefined / null / false.
    expect(body.token).toBeTruthy();
  });

  /**
   * TEST 3: Login with a wrong password (NEGATIVE test)
   * WHAT: A negative test checks that the system correctly REJECTS bad input.
   * WHY:  Testing only success is not enough. We must also make sure a wrong
   *       password does NOT give a token - otherwise anyone could log in.
   */
  test('POST - auth with wrong password (negative test)', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/auth`, {
      headers: HEADERS,
      data: { username: 'admin', password: 'wrong' },
    });

    // Note: this API still returns status 200, but the body contains an error
    // message instead of a token:  { "reason": "Bad credentials" }
    // (Many real APIs would return 401 Unauthorized here - always check the API docs.)
    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');

    // toBeUndefined = the field must NOT exist -> no token was given.
    expect(body.token).toBeUndefined();
  });
});
