# Playwright API Testing - GET, POST, PUT, PATCH, DELETE

These examples test a real, live API using Playwright. No browser opens; Playwright sends HTTP requests directly and checks the responses.

## 1. What is an API?

An **API** (Application Programming Interface) is how two programs talk to each other.
When you open a shopping app, the app (front end) asks the server (back end) for data through an API.

```
Your test  --- request (method + URL + headers + body) --->  Server
Your test  <-- response (status code + body) --------------  Server
```

## 2. Why test the API directly (not only the UI)?

| Reason | Explanation |
|---|---|
| **Fast** | No browser, no page loading. Each test here takes about 0.2 seconds. |
| **Stable** | No buttons or locators that break when the UI design changes. |
| **Finds bugs early** | The back end can be tested before the UI is even built. |
| **Tests the logic** | Checks the real rules: data saving, permissions, error handling. |

## 3. The 5 HTTP methods (CRUD)

| Method | CRUD | Meaning | Has body? | Real-life example | File |
|---|---|---|---|---|---|
| **POST** | Create | Add new data | Yes | Sign up / place an order | `post.spec.ts` |
| **GET** | Read | Fetch data, changes nothing | No | View your profile | `get.spec.ts` |
| **PUT** | Update | Replace the **whole** record | Yes (all fields) | Re-fill and save a whole form | `put.spec.ts` |
| **PATCH** | Update | Change **only some** fields | Yes (only changed fields) | Change only your phone number | `patch.spec.ts` |
| **DELETE** | Delete | Remove data | No | Delete a post / cancel an order | `delete.spec.ts` |

### PUT vs PATCH (a common interview question)

```
Original:  { name: "Parthi", price: 1500, needs: "Breakfast" }

PUT   body: { name: "Parthi", price: 3000, needs: "Dinner" }   <- must send ALL fields
PATCH body: { price: 3000, needs: "Dinner" }                   <- send ONLY what changes

Result of both: { name: "Parthi", price: 3000, needs: "Dinner" }
```

## 4. HTTP status codes used here

| Code | Meaning | Where we see it |
|---|---|---|
| **200** | OK, success | GET, POST, PUT, PATCH |
| **201** | Created | DELETE (this API's own choice; most APIs return 200 or 204) |
| **403** | Forbidden, not allowed | PUT / PATCH / DELETE without a token |
| **404** | Not Found | GET on a deleted or non-existent ID |

Quick rule: **2xx** = success, **4xx** = your request was wrong, **5xx** = the server broke.

## 5. Key terms

| Term | Meaning |
|---|---|
| **Endpoint** | A specific URL path, e.g. `/booking` or `/booking/4946` |
| **Headers** | Extra info about the request, e.g. "I'm sending JSON" (`Content-Type`) |
| **Body / Payload** | The data sent with POST / PUT / PATCH |
| **Path parameter** | A value inside the URL path: `/booking/4946` |
| **Query parameter** | A filter after `?` in the URL: `/booking?firstname=Parthi` |
| **Token** | A "login pass" you get from `/auth` and send with protected requests |
| **JSON** | The text format used to send data: `{ "key": "value" }` |
| **Positive test** | Checks that valid input works |
| **Negative test** | Checks that invalid input is correctly **rejected** |

## 6. Files in this folder

| File | Purpose |
|---|---|
| `helpers.ts` | Shared code: URL, headers, sample data, `getToken()`, `createBooking()`. Not a test file. |
| `post.spec.ts` | Create a booking, get a token, wrong-password negative test |
| `get.spec.ts` | Get all bookings, get one, search with query params, 404 for an unknown ID |
| `put.spec.ts` | Full update, no-token negative test |
| `patch.spec.ts` | Partial update (checks other fields are unchanged), no-token negative test |
| `delete.spec.ts` | Delete and confirm with GET returning 404, no-token negative test |

**Why each file creates its own booking:** each file runs on its own and doesn't depend on another file running first. If one file fails, the others still work.

## 7. How a test is built (the pattern used in every file)

```ts
test('name of test', async ({ request }) => {      // 1. "request" = Playwright's API client
  const response = await request.get(URL, {...});  // 2. Send the request
  expect(response.status()).toBe(200);             // 3. Check the status code
  const body = await response.json();              // 4. Read the response body
  expect(body.firstname).toBe('Parthi');           // 5. Check the data
});
```

## 8. How to run

```bash
# Run all API tests
npx playwright test tests/Batch-1-TRY/API --project=chromium --reporter=list

# Run only one file
npx playwright test tests/Batch-1-TRY/API/get.spec.ts --project=chromium --reporter=list
```

`--project=chromium` is needed because `playwright.config.ts` also has `bdd` and `cucumber` projects.
`--reporter=list` prints each test result and the `console.log` output in the terminal.

API docs: https://restful-booker.herokuapp.com/apidoc/index.html
