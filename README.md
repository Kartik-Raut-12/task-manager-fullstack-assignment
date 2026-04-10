# Task Manager App

A simple full-stack task manager built with React, Vite, Node.js, and Express.

## Features
- View tasks
- Add task
- Mark task complete
- Delete task
- Loading and error handling

## Tech Stack
- React + Vite
- Node.js + Express
- Axios

## Assumptions / Trade-offs

- I used in-memory storage (a JavaScript array) instead of a database to keep the solution simple and complete it within the given time limit.
- Because of this, the data resets whenever the backend server is restarted.
- As mentioned in the assignment, I focused more on functionality, API integration, and clean code structure rather than advanced UI styling.
- The task update functionality is handled through the Complete / Undo action for changing the task status.