/**
 * patch.spec.ts
 * -------------
 * WHAT: Tests for the HTTP PATCH method.
 *
 * PATCH = UPDATE only PART of a record.
 *         You send ONLY the fields you want to change. Everything else stays as it was.
 *         Real-life example: changing only your phone number in your profile,
 *         without touching your name, email, address, etc.
 *
 * WHY use PATCH instead of PUT?
 *   - Smaller request (less data sent over the network).
 *   - Safer: you can't accidentally wipe out other fields you didn't send.
 *
 * PATCH is a protected action -> it needs the auth token.
 *
 * Endpoint used in this file:
 *   PATCH /booking/{id}  -> change some fields of the booking
 */

import { test, expect } from '@playwright/test';
import { BASE_URL, HEADERS, sampleBooking, createBooking, getToken } from './helpers';

test.describe('PATCH - partial update', () => {
  let token: string;
  let bookingId: number;

  // Prepare a token (permission) and a fresh booking (something to update).
  test.beforeAll(async ({ request }) => {
    token = await getToken(request);
    bookingId = await createBooking(request);
  });

  /**
   * TEST 1: Change only 2 fields
   * WHY: Prove two things -
   *      (a) the fields we sent DID change, and
   *      (b) the fields we did NOT send stayed EXACTLY the same.
   *      Point (b) is what makes PATCH different from PUT.
   */
  test('PATCH - update only price and additional needs', async ({ request }) => {
    const response = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
      headers: { ...HEADERS, Cookie: `token=${token}` },
      // Only 2 fields in the body - not the whole booking.
      data: { totalprice: 3000, additionalneeds: 'Dinner' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('PATCH response:', body);

    // (a) The fields we sent are updated
    expect(body.totalprice).toBe(3000);              // was 1500
    expect(body.additionalneeds).toBe('Dinner');     // was 'Breakfast'

    // (b) The fields we did NOT send are unchanged (still the original sampleBooking values)
    expect(body.firstname).toBe(sampleBooking.firstname);
    expect(body.lastname).toBe(sampleBooking.lastname);
    expect(body.bookingdates).toEqual(sampleBooking.bookingdates);
    // toBe    -> for simple values (string, number, boolean)
    // toEqual -> for objects / arrays (compares the content inside)
  });

  /**
   * TEST 2: Try PATCH without a token (NEGATIVE test)
   * WHY: Even a small change must require permission.
   * 403 = Forbidden
   */
  test('PATCH - without token is forbidden (negative test)', async ({ request }) => {
    const response = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
      headers: HEADERS,          // no token on purpose
      data: { totalprice: 1 },
    });
    expect(response.status()).toBe(403);
  });
});
