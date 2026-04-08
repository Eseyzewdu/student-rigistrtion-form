# Student Registration Project

This project is a simple Node.js + PostgreSQL student registration system. It stores student details in a database and displays registered students in a table.

## Project Structure

- `public/index.html` — Registration UI and student list.
- `public/assets/style.css` — Styles for the page.
- `public/assets/style.js` — JavaScript to submit the form and fetch students.
- `server.js` — Express server with API routes.
- `package.json` — Node.js dependencies.
- `db_setup.sql` — SQL file to create the database and table.

## Setup

1. Install Node.js (version 16 or higher).
2. Install PostgreSQL and create a database.
3. Clone or copy the project folder.
4. Run `npm install` to install dependencies.
5. Set up the database:
   - Create a PostgreSQL database named `student_db`.
   - Run the SQL commands in `db_setup.sql` (using psql or a GUI tool).
6. Set the `DATABASE_URL` environment variable:
   - For local: `postgresql://username:password@localhost:5432/student_db`
   - For production (Render), set it in your Render service settings.
7. Run `npm start` to start the server.

## Usage

Open `http://localhost:3000` in your browser (or the deployed URL).

- Fill the student registration form.
- Submit to save the student in the database.
- Scroll down to see the registered student list.

## Deployment on Render

1. Push your code to GitHub.
2. Create a new Web Service on Render.
3. Connect your GitHub repo.
4. Set the build command: `npm install`
5. Set the start command: `npm start`
6. Add environment variable: `DATABASE_URL` with your PostgreSQL connection string.
7. Deploy!

## Troubleshooting

- If the page cannot save students, check the database connection.
- Check server logs for errors.
- Ensure PostgreSQL is running and credentials are correct.
