# Finance Dashboard Application

This is a responsive, modern finance dashboard built with React and Ant Design to help users manage their financial records effectively.tansack query is used for state management.

## Features

- **Dashboard Overview**: Summary cards showing total balance, current income, and expenses over time. Includes dynamic charts for time-based trends and categorical spending breakdowns.
- **Transactions Management**: Complete list of financial transactions with robust filtering and sorting capabilities. Users can add, edit, and delete transactions.
- **Insights**: Simple analytical views detailing high spending categories, monthly comparisons, and quick tips for financial success.
- **Role-Based UI Simulation**: Handles viewer vs. admin access constraints simulating restricted functionalities.
- **Modern UI/UX**: Premium, responsive interface featuring interactive glassmorphism components with seamless light/dark configurations.

## Tech Stack

The application is built leveraging standard modern web technologies:

- **Frontend Framework**: [React 18](https://react.dev/) via [Vite](https://vitejs.dev/)
- **UI Library**: [Ant Design](https://ant.design/) for standardized, enterprise-grade interface components
- **State Management**: React Context (Global UI State) & [TanStack Query](https://tanstack.com/query/latest) (Server/API State)
- **Styling**: Vanilla CSS for layouts alongside AntD themes

## Getting Started

### Prerequisites

You need Node.js and npm installed on your local machine.

### Installation

1. Copy the project repository to your local system and navigate to the root directory.
   ```bash
   cd finance-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/` (or the port specified by Vite in the terminal).

## Usage

- Navigate the **Dashboard** to get an overall picture of your finances.
- Navigate to the **Transactions** view using the sidebar to explore, filter, and manage indvidual transactions.
- Click **"Add Transaction"** to input new revenue or expenses.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Bundles the app for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Locally previews the production build.
