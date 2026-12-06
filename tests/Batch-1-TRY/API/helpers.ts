/**
 * helpers.ts
 * ----------
 * WHAT: Common code shared by all the API test files (get, post, put, patch, delete).
 *
 * WHY:  Every test file needs the same URL, the same headers, the same sample data,
 *       and often a login token or a booking to work on. Instead of copy-pasting that
 *       code into 5 files, we write it ONCE here and import it where needed.
 *       If the URL or the password changes, we only edit this one file.
 *
 * NOTE: This file name does NOT end with ".spec.ts", so Playwright will NOT run it
 *       as a test. It is just a normal TypeScript file holding reusable code.
 *
 * API used: Restful-Booker (a free public practice API for hotel bookings)
 * Docs:     https://restful-booker.herokuapp.com/apidoc/index.html
 */

// APIRequestContext = the TYPE of Playwright's "request" object (the thing that sends HTTP calls).
//                     We import it only so TypeScript knows what kind of parameter our functions take.
// expect            = Playwright's assertion function, used to check results (pass / fail).
import { APIRequestContext, expect } from '@playwright/test';

/**
 * BASE_URL
 * WHAT: The main address of the API server.
 * WHY:  Every endpoint starts with this. We add the path after it,
 *       e.g. BASE_URL + '/booking'  ->  https://restful-booker.herokuapp.com/booking
 * "export" means other files can import and use it.
 */
export const BASE_URL = 'https://restful-booker.herokuapp.com';

/**
 * HEADERS
 * WHAT: Extra information sent along with every request.
 *   - Accept: 'application/json'        -> "Server, please send me the reply in JSON format."
 *   - Content-Type: 'application/json'  -> "Server, the data I am sending you is JSON."
 * WHY:  Without these, the server may reply in XML/HTML or may not understand our body.
 */
export const HEADERS = { Accept: 'application/json', 'Content-Type': 'application/json' };

/**
 * sampleBooking
 * WHAT: Test data - one hotel booking - in the exact shape the API expects.
 * WHY:  Used as the request body when we CREATE a booking (POST), and later used
 *       to CHECK that the server saved/returned the same values.
 */
export const sampleBooking = {
  firstname: 'Parthi',               // string
  lastname: 'GT',                    // string
  totalprice: 1500,                  // number
  depositpaid: true,                 // boolean (true / false)
  bookingdates: {                    // nested object
    checkin: '2026-11-01',           // date format: YYYY-MM-DD
    checkout: '2026-11-05',
  },
  additionalneeds: 'Breakfast',      // string
};

/**
 * getToken()
 * WHAT: Logs in to the API and returns a "token" (a long random string).
 *
 * WHY:  Reading data (GET) and creating data (POST) are open to everyone.
 *       But CHANGING or DELETING data (PUT / PATCH / DELETE) is protected -
 *       the server must know you are allowed to do it.
 *       So first we log in with username + password, the server gives us a token,
 *       and we send that token with every protected request (like showing an ID card).
 *
 * "async"  = this function does work that takes time (a network call).
 * "await"  = wait here until the network call finishes, then continue.
 * Promise<string> = this function will (eventually) give back a string - the token.
 */
export async function getToken(request: APIRequestContext): Promise<string> {
  // Send a POST request to /auth with the login details in the body.
  // "data" = the request body. Playwright converts this JS object to JSON automatically.
  const response = await request.post(`${BASE_URL}/auth`, {
    headers: HEADERS,
    data: { username: 'admin', password: 'password123' },   // public demo credentials
  });

  // response.ok() is true when the status code is 200-299 (success).
  // If login failed, the test stops here with a clear failure.
  expect(response.ok()).toBeTruthy();

  // response.json() reads the reply body and converts it from JSON text to a JS object.
  // The reply looks like: { "token": "abc123xyz" }  -> so we take .token
  const token = (await response.json()).token;

  // Make sure we really received a token (not undefined / empty).
  expect(token).toBeTruthy();

  return token;
}

/**
 * createBooking()
 * WHAT: Creates a brand-new booking on the server and returns its ID number.
 *
 * WHY:  GET, PUT, PATCH and DELETE tests all need a booking that already exists.
 *       If we used a fixed ID like 1, someone else on the internet might change or
 *       delete it, and our test would fail randomly.
 *       By creating OUR OWN fresh booking before each test file, every file has
 *       its own data and can run independently (no dependency on other files).
 */
export async function createBooking(request: APIRequestContext): Promise<number> {
  const response = await request.post(`${BASE_URL}/booking`, {
    headers: HEADERS,
    data: sampleBooking,
  });
  expect(response.ok()).toBeTruthy();

  // The reply looks like: { "bookingid": 4946, "booking": { ...our data... } }
  // We only need the ID so the other tests know which booking to work on.
  return (await response.json()).bookingid;
}
