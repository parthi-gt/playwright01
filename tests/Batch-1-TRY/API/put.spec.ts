/**
 * put.spec.ts
 * -----------
 * WHAT: Tests for the HTTP PUT method.
 *
 * PUT = UPDATE by REPLACING the WHOLE record.
 *       You must send ALL the fields, even the ones you are not changing.
 *       Real-life example: re-filling an entire form and saving it again.
 *
 * PUT vs PATCH (very common interview question):
 *   PUT   -> send the COMPLETE object. Missing fields may be lost / cause an error.
 *   PATCH -> send ONLY the fields you want to change. Other fields stay the same.
 *
 * PUT is a protected action -> it needs the auth token.
 *
 * Endpoint used in this file:
 *   PUT /booking/{id}  -> replace the booking with new data
 */

import { test, expect } from '@playwright/test';
import { BASE_URL, HEADERS, createBooking, getToken } from './helpers';

test.describe('PUT - full update', () => {
  let token: string;       // login token, needed for protected requests
  let bookingId: number;   // the booking we will update

  /**
   * beforeAll: runs once before the tests.
   * WHY: To update a booking we need (1) permission = token, and
   *      (2) something to update = a booking. So we prepare both here.
   */
  test.beforeAll(async ({ request }) => {
    token = await getToken(request);
    bookingId = await createBooking(request);
  });

  /**
   * TEST 1: Replace the whole booking
   * WHY: Check that every field is updated with the new values.
   */
  test('PUT - replace the whole booking', async ({ request }) => {

    // The NEW data. Notice: ALL fields are present (that's the rule for PUT).
    // Every value is different from sampleBooking, so we can see the change clearly.
    const updatedBooking = {
      firstname: 'Parthiban',
      lastname: 'Kumar',
      totalprice: 2500,
      depositpaid: false,
      bookingdates: { checkin: '2026-12-10', checkout: '2026-12-15' },
      additionalneeds: 'Lunch',
    };

    const response = await request.put(`${BASE_URL}/booking/${bookingId}`, {
      // ...HEADERS = "spread" operator: copies Accept + Content-Type from HEADERS,
      //              then we ADD the Cookie header on top.
      // Cookie: token=xxx = how this API expects the token to be sent.
      //              (Other APIs often use  Authorization: Bearer <token>  instead.)
      headers: { ...HEADERS, Cookie: `token=${token}` },
      data: updatedBooking,
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('PUT response:', body);

    // The server must return the booking with ALL the new values.
    expect(body).toEqual(updatedBooking);
  });

  /**
   * TEST 2: Try PUT without a token (NEGATIVE test)
   * WHY: Security check - nobody should be able to change data without logging in.
   * 403 = Forbidden ("I know what you want, but you are not allowed.")
   */
  test('PUT - without token is forbidden (negative test)', async ({ request }) => {
    const response = await request.put(`${BASE_URL}/booking/${bookingId}`, {
      headers: HEADERS,               // no Cookie / token here on purpose
      data: { firstname: 'NoToken' },
    });
    expect(response.status()).toBe(403);
  });
});
