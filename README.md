# Contact CRUD App

This simple Node.js application connects to a local MongoDB instance and performs a series of CRUD operations against a `contact` database and `contactlist` collection.

## Setup

1. Ensure MongoDB is running locally (default at `mongodb://localhost:27017`).
2. Open a terminal and navigate to this folder:
   ```sh
   cd "/Users/macbookpro/Documents/GomyCode/React Checkpoint/contact-crud-app"
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Run the script:
   ```sh
   npm start
   ```

## Behaviour

- The script creates the `contact` database and the `contactlist` collection.
- It inserts five sample documents.
- It then logs results for the following operations:
  1. Display all contacts.
  2. Show one person by ID.
  3. Show contacts older than 18.
  4. Show contacts older than 18 whose first or last name contains "ah".
  5. Update the first name of "Kefi Seif" to "Anis".
  6. Delete contacts younger than 5.
  7. Display the final list of contacts.

> **Note:** Take screenshots of the console output for verification, as requested in the checkpoint instructions.

You can modify or extend the script as needed for further experimentation.