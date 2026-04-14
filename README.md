# QR Code Generator (Static & Dynamic)

A full-stack application for generating both static and dynamic QR codes. The project consists of a Next.js frontend and a FastAPI (Python) backend connected to a MongoDB database.

## 🚀 Features

- **Static & Dynamic Options:** Generate classic static QR codes locally, or create dynamic QR codes for trackable links.
- **Dynamic redirection:** Update the underlying destination URL of the QR code without changing the QR image itself.
- **Click Tracking:** Tracks the number of total clicks/scans for each dynamic QR code.
- **Modern UI:** Responsive frontend built with Next.js and Tailwind CSS.
- **Fast Backend:** Python FastAPI backend for speedy short ID resolution and MongoDB connection.

## 🏗️ Architecture

- **Frontend:** Next.js, React, Tailwind CSS, `qrcode.react` (located in the `frontend/` directory)
- **Backend:** Python, FastAPI, PyMongo (located in the `backend/` directory)
- **Database:** MongoDB

---

## 🛠️ Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/en/) & `pnpm` (or `npm`/`yarn`)
- [Python 3.8+](https://www.python.org/)
- MongoDB Database (Local or MongoDB Atlas)

---

## 💻 Running the Application Locally

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Set up a virtual environment (recommended):
   ```bash
   python -m venv .venv
   source .venv/bin/activate   # On MacOS/Linux
   # or
   # .venv\Scripts\activate    # On Windows
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   - Create a `.env` file or export your connection string.
   - Example (you can copy from `.env.example` at the root):
     ```bash
     export MONGO_URI="mongodb+srv://<username>:<password>@cluster0..."
     ```
5. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
   *The backend will be available at `http://127.0.0.1:8000`*

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies using your preferred package manager (using pnpm as it is set as default in workspace):
   ```bash
   pnpm install
   ```
3. Start the Next.js development server:
   ```bash
   pnpm run dev
   ```
   *The frontend will be available at `http://localhost:3000`*

---

## 🔒 Environment Variables

Do **not** commit actual passwords, API keys, or database URIs to this repository!
A template for environment variables can be found in `.env.example`.

For Next.js frontend, place `.env.local` inside the `frontend/` directory.
For FastAPI backend, place `.env` inside the `backend/` directory or export `MONGO_URI`.

---

## 📝 License

This project is open-source and available under the MIT License.
