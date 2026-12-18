# Commands Executed

## Installing Playwright
- pnpm create playwright

## Runs the end-to-end tests.
- pnpm exec playwright test
    
## Starts the interactive UI mode.
- pnpm exec playwright test --ui
    
## Runs the tests only on Desktop Chrome.
- pnpm exec playwright test --project=chromium
    
## Runs the tests in a specific file.
- pnpm exec playwright test example
    
## Runs the tests in debug mode.
- pnpm exec playwright test --debug
    
## Auto generate tests with Codegen.
- pnpm exec playwright codegen
    
## To open last HTML report run
- pnpm exec playwright show-report

## Tagging the tests with @smoke ("Test with valid creds @smoke")
- pnpm exec playwright test --grep @smoke

## Headed Mode
- pnpm exec playwright test --grep @smoke --project=chromium --headed

# Install dependencies using pnpm

## dotenv 

####  Dotenv is a zero-dependency module that loads environment variables from a .env file into process.env

- pnpm add dotenv
- pnpm add -D dotenv: For a Playwright test project - dev dependency.
- pnpm install: installs everything already listed in package.json.

## Uncomment these from playwright.config.ts 
- import dotenv from 'dotenv';
- import path from 'path';
- dotenv.config({ path: path.resolve(__dirname, '.env') });


## Structure
- Pages: Business Logic or Validation
- Tests: Specifically for Tests and will call Pages

## 
- baseURL: process.env.BASE_URL
- So, in spec.ts file: await page.goto("/")


## Recommended Planning order

- Tests (scenarios): First identify what you need to test.
- Pages (Page Objects): Create reusable classes containing locators and actions.
- Fixtures: Set up reusable test dependencies, such as authenticated users.
- Implement tests: Write the actual Playwright test code using Pages and Fixtures.
- Execute and debug: Run tests and fix failures.


## Future:
- Need to see, if there is a way to use AI for Page Object Locators