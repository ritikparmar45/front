# Companies Directory

A modern React application to browse, filter, and sort companies. Built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Table**: Displays company details nicely on all devices.
- **Filtering**: Search by name, or filter by location and industry.
- **Sorting**: Sort companies by name (A-Z, Z-A).
- **Pagination**: Browse companies with ease (5 items per page).
- **Mock API**: Simulates network requests with loading and error states.
- **Premium UI**: Clean, modern aesthetic with smooth interactions.

## Project Structure

```
frontline/
├── src/
│   ├── components/
│   │   ├── CompanyTable.jsx   # The table component exhibiting company data
│   │   ├── Filters.jsx        # Search and dropdown filters
│   │   └── Pagination.jsx     # Pagination controls
│   ├── data/
│   │   └── companies.json     # Mock data source
│   ├── pages/
│   │   └── Home.jsx           # Main page containing logic and state
│   ├── services/
│   │   └── api.js             # Mock API service with simulated delay
│   ├── App.jsx                # Root component
│   ├── index.css              # Global styles & Tailwind directives
│   └── main.jsx               # Entry point
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js
├── package.json
└── vite.config.js
```

## How to Run Locally

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Open in browser**:
    Visit `http://localhost:5173` (or the URL shown in terminal).

## How to Deploy on Vercel

1.  **Push to GitHub**:
    - Initialize a git repository: `git init`
    - Add files: `git add .`
    - Commit: `git commit -m "Initial commit"`
    - Push to a new GitHub repository.

2.  **Deploy**:
    - Go to [Vercel](https://vercel.com).
    - Click "Add New Project".
    - Import your GitHub repository.
    - Vercel automatically detects Vite.
    - Click "Deploy".

## Tech Stack

- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript

## Design Decisions

- **State Management**: Used React `useState` and `useMemo` for efficient filtering and sorting on the client side without needing external libraries like Redux for this scope.
- **Styling**: Used Tailwind CSS for rapid, utility-first styling. Added custom scrollbars and hover effects for a premium feel.
- **Mocking**: Created a service layer (`api.js`) to decouple data fetching, making it easier to swap with a real backend later.
