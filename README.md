# sauce-demo-automation

End-to-end UI tests for the Sauce Demo shopping app, built with [Playwright](https://playwright.dev) and TypeScript using the Page Object Model.

## Flow Covered

1. Log in as a standard user
2. Open an item's detail page
3. Add the item to the cart
4. Continue to checkout
5. Checkout page 1 (your information)
6. Checkout page 2 (overview)
7. Checkout confirmation page

## Project Structure

```
data/        Test data (users, checkout details, constants) as JSON
fixtures/    Reusable Playwright fixtures (e.g. logged-in state)
pages/       Page objects: locators and actions per page
tests/       Specs grouped by feature (auth, inventory, cart, checkout)
```

## Prerequisites

- Node.js
- [pnpm](https://pnpm.io)

## Setup

```bash
pnpm install
pnpm exec playwright install
```

Create a `.env` file in the project root (it is git-ignored):

```
BASE_URL=<url of the app under test>
```

## Running the Tests

```bash
pnpm exec playwright test                          # all tests, all browsers
pnpm exec playwright test --project=chromium       # Desktop Chrome only
pnpm exec playwright test tests/cart               # a folder or file
pnpm exec playwright test --grep @smoke            # tagged tests
pnpm exec playwright test --headed                 # watch the browser
pnpm exec playwright test --ui                     # interactive UI mode
pnpm exec playwright test --debug                  # step-through debugger
```

## Reports

```bash
pnpm exec playwright show-report
```

Screenshots and videos are kept on failure; traces are collected on first retry.

## Browsers

Configured in `playwright.config.ts`: Chromium, Firefox and WebKit. The test id attribute is `data-test`.

## Notes

See `z_notes.md` for working notes and `z_test_scenarios.md` for the scenario list.
