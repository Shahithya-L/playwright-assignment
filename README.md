Playwright Automation Assignment

This project contains a small automation suite built using Playwright with JavaScript.  
It covers both UI and API testing based on the given assignment.

--------------------------------------------------

Tech Stack:
- Playwright (JavaScript)
- Node.js
- Page Object Model (POM)

--------------------------------------------------

Project Structure:

pages/
  ui/
    LoginPage.js
    BookStorePage.js
  api/
    UserService.js

tests/
  ui/
    bookstore.spec.js
  api/
    user.spec.js

utils/
  fileUtil.js

screenshots/
  (test report screenshots)

--------------------------------------------------

Environment Variables:

Credentials are handled using environment variables for better security and flexibility.

Example:
USERNAME=your_username  
PASSWORD=your_password  

The .env file is excluded from version control since it contains sensitive information.

--------------------------------------------------

UI Test Flow:

- Navigate to DemoQA website  
- Login using a manually created user  
- Verify username and logout button are visible  
- Navigate to Book Store section  
- Search for "Learning JavaScript Design Patterns"  
- Confirm the book appears in results  
- Extract Title, Author, and Publisher  
- Save the details to a file  
- Logout  

Note:  
Since there is only one UI test, the login step is handled directly within the test instead of using a global setup.

--------------------------------------------------

API Test Flow:

- Create a user and validate response  
- Fetch user details  
- Update the user name and validate  

Note:  
ReqRes is a mock API and does not persist data, so a static user ID is used for validation where required.

--------------------------------------------------

How to Run:

Install dependencies:
npm install  

Run tests:
npx playwright test  

Run in headed mode:
npx playwright test --headed  

View test report:
npx playwright show-report  

--------------------------------------------------

Test Report:

Screenshots of the Playwright HTML report are included in the screenshots folder as proof of execution.

--------------------------------------------------