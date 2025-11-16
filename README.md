# JS API Testing – QA Automation Project

This repository contains a small **QA automation project** built with JavaScript and Node.js.  
The goal of the project is to practice:

- Writing simple **utility functions** in JavaScript
- Calling a real **REST API** using Axios
- Creating **automated tests** with Mocha & Chai
- Running a Node.js test project from the command line

The project is intentionally small and focused, so it can be used as a learning playground and as a portfolio example.

---

## Project Overview

Inside the `js-api-project` folder you will find:

- A simple **API client** that fetches a post from a public test API (`JSONPlaceholder`)
- A small **string utilities module** that:
  - Converts a sentence to **Title Case**
  - Validates that a string is non-empty
- A full set of **automated tests** that:
  - Validate the shape of the API response
  - Verify the behavior of the string utility functions

This demonstrates basic but important skills for QA / automation:

- Understanding how APIs work
- Working with asynchronous code (`async/await`)
- Writing and running unit tests
- Reading and navigating a Node.js project structure

---

## Tech Stack

- **Language:** JavaScript (Node.js)
- **Runtime:** Node.js
- **HTTP Client:** Axios
- **Test Runner:** Mocha
- **Assertions:** Chai

---

## Project Structure

```text
js-api-testing/
└── js-api-project/
    ├── package.json
    ├── src/
    │   ├── apiClient.js        # Fetches a post by ID from JSONPlaceholder
    │   └── stringUtils.js      # Title-case + non-empty string utilities
    └── test/
        ├── apiClient.test.js   # Tests the API client
        └── stringUtils.test.js # Tests the string utilities
