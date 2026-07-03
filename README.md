# Tichi Automation Testing

Automated Login and Signup functionality of the Tichi web application using Playwright with JavaScript and the Page Object Model (POM).

## Project Overview

This project automates the Login and Signup workflows of the Tichi web application.

## Tech Stack

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)

## Test Coverage

### Login Module

- Valid Login
- Invalid Password
- Invalid Email Format
- Empty Email
- Empty Password
- Password Visibility Toggle
- Forgot Password Navigation
- Session Persistence
- Registered Email Opens Password Page
- Google Sign-In Button

### Signup Module

- Successful Signup
- First Name Required
- Password Required
- Confirm Password Required
- Password Mismatch
- Weak Password
- Invalid Mobile Number
- Terms Required
- Password Visibility Toggle
- First Name Rejects Numbers

## Total Automated Test Cases

20

## Reports

Playwright HTML Report

## Login Execution Report

![Login Report](Assignment-Documents/Execution-Report/Login_Report.jpeg)

## Signup Execution Report

![Signup Report](Assignment-Documents/Execution-Report/Signup_Report.png)

## Run Tests

Install dependencies

```bash
npm install
```

Run all tests

```bash
npx playwright test
```

Run Login tests

```bash
npx playwright test tests/login.spec.js
```

Run Signup tests

```bash
npx playwright test tests/signup.spec.js
```

Generate Report

```bash
npx playwright show-report
```

## 📂 Project Structure

```text
TICHI-AUTOMATION/
│
├── Assignment-Documents/
│   ├── TestCases.xlsx
│   ├── DefectReport.docx
│   └── Execution-Report/
│       ├── Login_Report.jpeg
│       └── Signup_Report.png
├── pages/
│   ├── LoginPage.js
│   └── SignupPage.js
│
├── tests/
│   ├── login.spec.js
│   └── signup.spec.js
│
├── utils/
│   └── testData.js
│
├── playwright-report/
│   └── index.html
│
├── test-results/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Author

ANISABARVIN A

B.Tech Information Technology

Sri Shakthi Institute of Engineering and Technology