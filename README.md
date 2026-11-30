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

