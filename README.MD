# 🎭 Playwright Test Automation Framework

This repository contains an end-to-end **Playwright Test Automation Framework** built with **TypeScript**, following the **Page Object Model (POM)** design pattern.  
It is designed for scalable, readable, and maintainable web test automation.

---

## 🚀 Features

✅ Built with [Playwright](https://playwright.dev) + TypeScript  
✅ Page Object Model (POM) structure  
✅ Reusable utility classes for actions & validations  
✅ Custom Playwright fixtures for clean setup/teardown  
✅ Centralized test data management (`testData.json`)  
✅ Support for parallel execution  
✅ Ready for CI/CD integration (GitHub Actions, Jenkins, Azure, etc.)  
✅ Extensible for Allure / HTML reporting

---

## 🧱 Project Structure

📁 playwright-framework/
├── 📁 fixtures/
│ └── baseFixture.ts # Custom Playwright fixtures for page objects
│
├── 📁 pages/
│ └── login.page.ts # Page Object for Login
│
├── 📁 tests/
│ └── login.spec.ts # Test cases for login functionality
│
├── 📁 utils/
│ ├── locator.actions.ts # Wrapper for locator-based interactions
│ └── expect.validator.ts # Wrapper for custom assertions
│
├── 📁 testData/
  └── testData.json # All test data in one place


## ⚙️ Installation

### Prerequisites
- [Node.js](https://nodejs.org/) ≥ 18
- npm (comes with Node)
- Git (if cloning from a repo)

### Steps
```bash
# 1️⃣ Clone the repo
git clone https://github.com/Akash64n/Playwright-Test-Automation-Framework.git

# 2️⃣ Move into project directory
cd playwright-framework

# 3️⃣ Install dependencies
npm install

# 4️⃣ Install Playwright browsers (Chromium, Firefox, WebKit)
npx playwright install

├── playwright.config.ts # Playwright test configuration
├── package.json # Node dependencies and scripts
└── README.md # Framework documentation


Running Tests

# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/login.spec.ts

# Run tests headed (for debugging)
npx playwright test --headed

# Run tests with UI mode
npx playwright test --ui

#  Generate Allure report
npm install -g allure-commandline # to install allure global command line tool
npm run allure:generate # to generate allure report 
npm run allure:open # open the allure report in local

#Test Cases
please find attached in the root of the repo