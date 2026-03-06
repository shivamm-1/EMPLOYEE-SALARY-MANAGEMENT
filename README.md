# Employee Salary Management (MERN)

> A modern salary management dashboard built with the MERN stack (MongoDB, Express, React, Node). Track employee salary records, compute net pay, and manage salary status with an easy-to-use interface.

---

## 🚀 Project Description

**Employee Salary Management** is a full-stack salary record management application designed for small teams and HR personnel who need a lightweight system to:

- Store and manage employee salary records
- Track monthly pay details, allowances, deductions, and net salary
- Search, filter, edit, and delete salary entries
- Maintain a clean UI with responsive views

This project showcases a full MERN implementation with a React + Vite frontend, an Express API backend, and MongoDB for persistent storage.

---

## ✨ Features

- ✅ Create, read, update, delete (CRUD) salary records
- ✅ Search by name, designation, employee ID, status, month, and more
- ✅ Filter records by status and designation
- ✅ Live net salary calculation (basic + allowances - deductions)
- ✅ Responsive UI built with Tailwind CSS (via DaisyUI)
- ✅ REST API with Express + MongoDB
- ✅ Built with modern tooling (Vite, ES modules, React Hooks)

---

## 🧰 Tech Stack Used

### Frontend

- React (Vite)
- Tailwind CSS + DaisyUI
- React Router
- Axios
- react-hot-toast
- lucide-react (icons)

### Backend

- Node.js + Express
- Mongoose (MongoDB ODM)
- dotenv
- cors

### Database

- MongoDB (Atlas or local)

### Other Tools / Libraries

- ESLint (frontend)
- PostCSS
- Vite

---

## 🏗️ System Architecture / Project Workflow

1. **Frontend** (`frontend/`)
   - Presents a simple dashboard with salary cards
   - Supports searching, filtering, creation, editing, and deletion
   - Sends API requests to backend using Axios

2. **Backend** (`backend/`)
   - Exposes REST endpoints under `/salary`
   - Validates requests and returns JSON responses
   - Uses Mongoose models to persist salary documents in MongoDB

3. **Database**
   - Salary documents store employee metadata + salary calculations
   - MongoDB can be hosted locally or in the cloud (MongoDB Atlas)

---

## 📁 Folder Structure

```
backend/
  package.json
  src/
    server.js
    config/
      db.js
    controllers/
      salaryController.js
    models/
      salaryModel.js
    routes/
      salaryRoutes.js

frontend/
  package.json
  vite.config.js
  public/
  src/
    main.jsx
    App.jsx
    index.css
    components/
      Navbar.jsx
      SalaryCard.jsx
      SalaryNotFound.jsx
    lib/
      axios.js
      utils.js
    pages/
      HomePage.jsx
      CreatePage.jsx
      ReportPage.jsx
      SalaryDetailPage.jsx
  eslint.config.js
  tailwind.config.js
  postcss.config.js
```

---

## 🛠️ Installation and Setup Instructions

### 1) Clone Repository

```bash
git clone https://github.com/<shivamm-1>/<EMPLOYEE-SALARY-MANAGEMENT>.git
cd <EMPLOYEE-SALARY-MANAGEMENT>
```

### 2) Install Dependencies

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd ../frontend
npm install
```

### 3) Setup Environment Variables

Create a `.env` file in the `backend/` folder. See the example in the next section.

### 4) Start Backend Server

From the `backend/` folder:

```bash
npm run dev
```

This starts the backend on the port configured in `.env` (default is `3001`).

### 5) Start Frontend

From the `frontend/` folder:

```bash
npm run dev
```

By default the frontend runs on `http://localhost:5173` and talks to the backend via `http://localhost:3000` (or the configured backend URL).

---

## 🔐 Environment Variables (.env example)

Create `backend/.env` (this file should not be committed):

```env
PORT=3001
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/<database>?retryWrites=true&w=majority
```

Optionally adjust the frontend `src/lib/axios.js` baseURL if you deploy the backend under a different host.

---

## 🧩 API Endpoints

All routes are prefixed with `http://localhost:<BACKEND_PORT>/salary`

| Method | Endpoint      | Description                      |
| ------ | ------------- | -------------------------------- |
| GET    | `/salary`     | Get all salary records           |
| GET    | `/salary/:id` | Get a single salary record by ID |
| POST   | `/salary`     | Create a new salary record       |
| PUT    | `/salary/:id` | Update an existing salary record |
| DELETE | `/salary/:id` | Delete a salary record           |

### Payload Schema (POST / PUT)

```json
{
  "employee_id": 123,
  "name": "John Doe",
  "designation": "Software Engineer",
  "basic_salary": 3000,
  "allowances": 300,
  "deductions": 100,
  "net_salary": 3200,
  "month": "2024-03-01T00:00:00.000Z",
  "status": "PAID"
}
```

---

## 📌 Usage Guide

1. Start the backend and frontend servers.
2. Open the frontend in your browser (default: `http://localhost:5173`).
3. Use the search bar and filters to explore salary records.
4. Click **"Create New Salary"** to add a record.
5. Click a salary card to view details, edit the entry, or delete it.

---

## 🧭 Example User Flow

1. **HR Manager logs in** (no auth yet) and lands on the dashboard.
2. They click **"Create New Salary"**, fill in employee details and salary breakdown.
3. They submit the form and see the new record appear in the dashboard.
4. They filter by **Status: UNPAID** to see pending salaries.
5. They click a record to adjust the salary and save changes.

---

## 🧗 Challenges Faced During Development

- Ensuring the net salary stays consistent across create/edit forms.
- Handling date formatting for the `month` field between MongoDB and the UI.
- Keeping the frontend and backend in sync with data validation and error handling.

---

## 🚀 Future Improvements / Roadmap

- ✅ Add authentication (JWT / OAuth)
- ✅ Add role-based access control (Admin / Manager / Employee)
- ✅ Add pagination and sorting for large record sets
- ✅ Add export (CSV / PDF) reports
- ✅ Improve UX with inline editing and validation
- ✅ Add unit/integration tests for backend and frontend

---

## 🛑 Repository Use

This project is intended for internal use only and is not open source.

If you need to request changes or updates, please reach out to the project owner or maintainers directly.

---

## 👤 Author

**Shivam Mallick** 

- GitHub: [@shivamm-1](https://github.com/shivamm-1)

---

## 🙏 Acknowledgements

- [Vite](https://vitejs.dev/) - For the blazing fast frontend build tooling
- [Express](https://expressjs.com/) - Backend API framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Tailwind CSS](https://tailwindcss.com/) & [DaisyUI](https://daisyui.com/) - UI styling
- [React Hot Toast](https://react-hot-toast.com/) - Friendly notifications

---

> Built with ❤️ by [Shivam Mallick]
