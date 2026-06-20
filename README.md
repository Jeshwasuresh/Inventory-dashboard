# Auto Part Inventory Dashboard

A full-stack web application designed for managing and tracking auto part inventories. This project features a React-based frontend for a dynamic user interface and a Node.js/Express backend powered by a SQLite database.

## 🚀 Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **HTTP Client**: Axios
- **File Processing**: ExcelJS, XLSX, File-Saver
- **Styling**: Standard CSS / Framework (depending on configuration)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite3
- **File Uploads**: Multer
- **Middleware**: CORS

## 📁 Project Structure

The project is split into two main directories:
- `/frontend`: Contains the Vite + React application.
- `/backend`: Contains the Node.js Express server and SQLite database.

## 🛠️ Installation & Setup

### 1. Backend Setup
Navigate to the backend directory, install dependencies, and start the server:

```bash
cd backend
npm install
node src/index.js
```
*(The backend server will automatically create the `database.sqlite` file if it doesn't exist upon first run).*

### 2. Frontend Setup
Open a **new** terminal, navigate to the frontend directory, install dependencies, and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

## ✨ Features
- **Inventory Management**: View, add, and manage auto parts in the database.
- **Excel/CSV Integration**: Import data directly from spreadsheets and export your current inventory back to Excel files using `xlsx` and `exceljs`.
- **Lightweight Database**: Uses SQLite for an embedded, zero-configuration database experience.
- **Fast Development**: Powered by Vite for instant Hot Module Replacement (HMR).

## 📝 Git & Version Control
When pushing this repository to GitHub or another remote, the local database files (`database.sqlite`, `inventory.db`) and uploaded files (`/uploads`) are intentionally ignored via the `.gitignore` file to ensure security and prevent merge conflicts with binary files.
