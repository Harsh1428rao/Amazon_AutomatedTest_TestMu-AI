# Amazon Playwright Automation Tests (JavaScript)

Automated test suite for Amazon.com using **Playwright + JavaScript**.

| Test | What it does |
|---|---|
| TC1 | Searches **iPhone**, opens first result, prints price, adds to cart |
| TC2 | Searches **Samsung Galaxy**, opens first result, prints price, adds to cart |

Both tests run **in parallel** using Playwright's built-in parallel execution.

---

## Prerequisites

Only **Node.js** is required — download from https://nodejs.org (LTS version)

Verify install:
```bash
node --version
npm --version
```

---

## Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/amazon-playwright-tests.git
cd amazon-playwright-tests
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Playwright browsers
```bash
npx playwright install chromium
```

### 4. Run the tests
```bash
npm test
```

---

## Expected Output

```
  Product : iPhone
  Price   : $799.00

  Product : Samsung Galaxy
  Price   : $699.99
```

---

## Project Structure

```
amazon-playwright-tests/
├── package.json              # Dependencies
├── playwright.config.js      # Parallel execution config
├── README.md
└── tests/
    ├── tc1-iphone.spec.js    # Test Case 1: iPhone
    └── tc2-galaxy.spec.js    # Test Case 2: Galaxy
```

---

## Tech Stack
- [Playwright](https://playwright.dev) v1.44.0
- [Node.js](https://nodejs.org) v18+
