# 🏎️ F1 Frontend

The client-side web application for the F1 Fullstack project. It provides an interactive user interface to communicate with the backend API, allowing users to browse and analyze Formula 1 driver and team statistics.

## 🛠️ Tech Stack
- **React** — A JavaScript library for building user interfaces.
- **Vite** — A fast build tool and development server.
- **JavaScript (ES6+) / JSX**
- **CSS** — For component styling.

## ⚙️ Requirements
To run this project locally, ensure you have **Node.js** (version 18 or higher is recommended) and the **npm** package manager installed on your system.

## 🚀 Getting Started (Local Setup)

1. Navigate to the frontend directory (if you are at the project root):
   ```bash
   cd f1_frontend

2. Install the required dependencies:
   npm install

3. Start the development server:
   npm run dev

Once the server starts, the terminal will provide a local URL (typically http://localhost:5173). Open this address in your web browser.

🔗 Backend Integration
For the application to function fully (e.g., fetching driver and team data), the backend server must be running. Ensure your Python backend is active locally (typically on http://localhost:8000 or http://127.0.0.1:8000).

📂 Project Structure
/src — Core application source code.

/components — Reusable UI components (cards, tables, buttons).

/assets — Images, icons, and fonts.

/public — Static assets served directly.

index.html — Main entry point (HTML template).

vite.config.js — Vite build configuration.
