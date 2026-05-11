# IT Help Desk Ticketing Dashboard

A React-based IT help desk dashboard for creating, managing, filtering, and tracking support tickets. This project simulates a real help desk workflow where users submit technical support requests and support staff manage ticket status, priority, affected assets, and SLA expectations.

## Project Purpose

I built this project to practice React fundamentals while creating something directly related to entry-level IT support and help desk roles. This project focuses on a realistic workplace use case: managing IT support tickets.

## Features

- Create new support tickets
- View all submitted tickets
- Update ticket status: Open, In Progress, or Resolved
- Delete tickets
- Search tickets by title, requester, category, or affected asset
- Filter tickets by status
- Filter tickets by priority
- Track affected IT assets
- Display submitted dates
- Show SLA expectations based on ticket priority
- Save tickets in browser localStorage so data stays after refresh
- Responsive layout for different screen sizes

## Tech Stack

- React
- JavaScript
- CSS
- Vite
- localStorage

## What I Learned

While building this project, I practiced:

- Creating and organizing React components
- Managing state with useState
- Running side effects with useEffect
- Passing data through props
- Handling forms in React
- Filtering and searching arrays
- Updating and deleting items from state
- Saving data to localStorage
- Creating a responsive dashboard layout with CSS

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── StatsGrid.jsx
│   ├── TicketCard.jsx
│   ├── TicketForm.jsx
│   └── TicketList.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/maganajustin-dev/it-helpdesk-dashboard.git
```

2. Go into the project folder:

```bash
cd it-helpdesk-dashboard
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local link shown in the terminal:

```text
http://localhost:5173/
```

## Future Improvements

- Add user login and role-based access
- Add a backend with Node.js and Express
- Store tickets in a real database
- Add ticket comments and technician notes
- Add ticket assignment to support staff
- Add charts for ticket analytics
- Add export to CSV

## Resume Summary

Built a React-based IT help desk dashboard with ticket creation, filtering, status updates, deletion, SLA labels, asset tracking, and browser-based persistence using localStorage.
