
# Notes Management App #

## Project Overview ##

This is a simple Notes Management application built using React.
The goal of this project is to demonstrate clean component architecture, proper state management, and thoughtful handling of different UI states such as loading, empty, and error scenarios, without using any backend or external state management libraries.

---

## Tech Stack ##

* React (Vite)
* JavaScript
* Tailwind CSS
* React Hooks (`useState`, `useEffect`)

---

## How to Run the Project Locally ##

1. Clone the repository

   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project directory

   ```bash
   cd notes-management-app
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Start the development server

   ```bash
   npm run dev
   ```

---

## Application Features ##

* Add a new note with a required title and optional description
* View all created notes in a list
* Delete individual notes
* Instant UI updates without page reloads

---

## Component Structure ##

* **App.jsx** – Manages global state and controls application flow
* **NoteForm.jsx** – Handles note creation and validation
* **NoteList.jsx** – Displays the list of notes
* **NoteItem.jsx** – Represents an individual note with delete functionality
* **Loader.jsx** – Displays a loading indicator during initial load
* **EmptyState.jsx** – Shown when no notes are available

---

## State Management ##

* State is managed using React hooks only
* Notes and loading states are stored in `App.jsx`
* State is passed to child components via props
* No external state management libraries are used

---

## UI States ##

* **Loading State** – Displays a loader on initial app load
* **Empty State** – Displays a message when no notes exist
* **Error State** – Displays an inline validation error when the title is missing

---

## Scope & Assumptions ##

* Frontend-only application
* No backend or persistent storage
* Notes reset on page refresh
* Focus on clarity and structure rather than advanced styling

---

## Conclusion ##

This project follows best practices for component-based development in React and meets all the requirements specified in the assignment.
