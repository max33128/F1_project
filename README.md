# 🏎️ F1 Fullstack Project

## 📝 Overview

This repository contains a comprehensive full-stack web application dedicated to Formula 1. The project utilizes a client-server architecture organized as a monorepo. While the user interface and server logic reside in a single repository, they are architected as two independent, decoupled modules. 

The primary objective of this project is to provide a robust platform for analyzing F1 data, featuring a predictive machine learning model for lap time estimation integrated into the backend.

## 📂 Project Structure

The repository is divided into two core directories:

*   **`/f1_backend`** — The server-side module. It is responsible for data storage, business logic, machine learning model inference, and exposing the REST API.
*   **`/f1_frontend`** — The client-side module. It provides the user interface (UI) and handles state management, consuming data from the backend API.

## 🛠️ Tech Stack

**Backend (`/f1_backend`):**
*   **Language:** Python 3
*   **Framework:** FastAPI *(replace with your actual framework if different: Flask, Django)*
*   **Database:** SQLite (`f1.db`)
*   **Machine Learning:** Scikit-learn (Random Forest)

**Frontend (`/f1_frontend`):**
*   **Library:** React
*   **Build Tool:** Vite
*   **Language:** JavaScript (ES6+) / JSX
*   **Styling:** CSS

## 🚀 Getting Started

To run this project locally, ensure you have **Python** and **Node.js** installed on your system. The application requires both the backend and frontend servers to be running simultaneously.



## 📸 Project Showcase & Key Features

Here is a visual overview of the F1 Fullstack application's user interface and core functionalities.

### 1. Driver Standings
<img width="596" height="287" alt="image" src="https://github.com/user-attachments/assets/0e054c0a-0188-4585-afd1-53e57c4511ea" />

*   **Description:** A dynamic table displaying the current Formula 1 drivers' championship standings. The UI features a sleek, dark-themed design with team-specific color accents, providing an intuitive and visually appealing way to track driver performance (Points and Wins).

### 2. Session Telemetry Viewer
<img width="595" height="221" alt="image" src="https://github.com/user-attachments/assets/aedc9643-7145-4da9-9283-8ba9476b250b" />

*   **Description:** An interactive telemetry analysis tool. Users can select a specific driver from the dropdown menu to visualize their lap data. The frontend renders a detailed line chart tracking speed, gear shifts, and RPM throughout the session, demonstrating advanced data visualization capabilities using React.

### 3. AI Lap Time Predictor (Machine Learning)
<img width="591" height="238" alt="image" src="https://github.com/user-attachments/assets/1910514d-2d39-41de-a93e-bc5d3629d76d" />

*   **Description:** The core feature of the project. This interface allows users to input specific race parameters (Track, Driver, Track Temperature, Tire Age, etc.). The React frontend sends a `POST` request to the Python backend, where a **Random Forest Regressor** processes the data. The model returns a highly accurate predicted lap time (e.g., `1:55.430`) alongside evaluation metrics such as **MAE (Mean Absolute Error)**, **RMSE**, and **R² score** to prove the model's reliability.
