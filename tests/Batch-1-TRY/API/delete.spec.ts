/**
 * delete.spec.ts
 * --------------
 * WHAT: Tests for the HTTP DELETE method.
 *
 * DELETE = REMOVE a record from the server.
 *          Real-life example: deleting a post, or cancelling an order.
 *
 * DELETE usually has no body - the ID in the URL tells the server WHAT to delete.
 * DELETE is a protected action -> it needs the auth token.
 *
 * Endpoint used in this file:
 *   DELETE /booking/{id}  -> delete that booking
 */

import { test, expect } from '@playwright/test';
import { BASE_URL, HEADERS, createBooking, getToken } from './helpers';

test.describe('DELETE - remove booking', () => {
  let token: string;
  let bookingId: number;

  /**
   * beforeAll: get a token and create a fresh booking.
   * WHY: We delete a booking WE created - never someone else's data.
   *      This is good practice: tests should clean up only their own test data.
   */
  test.beforeAll(async ({ request }) => {
    token = await getToken(request);
    bookingId = await createBooking(request);
  });

  /**
   * TEST 1: Delete the booking, then confirm it's really gone
   * WHY: Getting a "success" status is not enough proof. A good test also
   *      VERIFIES the result - so after deleting, we try to GET the same
   *      booking and expect 404 Not Found.
   */
  test('DELETE - remove the booking and verify it is gone', async ({ request }) => {

    // Step 1: Send the DELETE request (with token).
    const response = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
      headers: { ...HEADERS, Cookie: `token=${token}` },
    });

    // Restful-Booker returns 201 on a successful delete.
    // (Most APIs return 200 OK or 204 No Content - always check the API docs.)
    expect(response.status()).toBe(201);

    // Step 2: Try to read the same booking again.
    const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`, { headers: HEADERS });

    // It must not exist anymore -> 404 Not Found.
    expect(getResponse.status()).toBe(404);
  });

  /**
   * TEST 2: Try DELETE without a token (NEGATIVE test)
   * WHY: Deleting is the most dangerous action. If this test fails,
   *      anyone on the internet could delete data - a serious security bug.
   * 403 = Forbidden
   */
  test('DELETE - without token is forbidden (negative test)', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/booking/1`, { headers: HEADERS });
    expect(response.status()).toBe(403);
  });
});
