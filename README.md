# EmpTrack — Employee Management System (.NET Full Stack)

A production-style full-stack **Employee Management System** built with **ASP.NET Core 10 Web API**, **Entity Framework Core**, **SQL Server**, **React (Vite)**, and **Tailwind CSS v4** using a clean layered architecture, JWT authentication, and role-based authorization.

## Features

- **JWT Authentication & Authorization:** User registration and login with BCrypt password hashing and role-based access control (`Admin` / `Employee`).
- **Editorial-Enterprise UI:** Custom warm-ivory (`#F7F6F2`), deep forest (`#112A22`), and terracotta (`#D96B27`) design built with Tailwind CSS v4.
- **Dashboard Summary:** Live metrics for total, active, and inactive employees, active ratio bar, and department-wise headcount distribution.
- **Employee Management:** Full CRUD operations, search, department & status filtering, multi-field sorting, pagination, and `PATCH` status toggles (Activate / Deactivate).
- **Department Management:** Create, edit, and delete departments with validation preventing deletion of departments that still have employees.
- **Database Engineering:** EF Core Code First migrations plus custom SQL Server Views, Functions, and Stored Procedures (`database/sql_objects.sql`).
- **Error Handling & API Docs:** Global exception middleware returning clean JSON responses and Swagger UI for interactive testing.

## Tech Stack

- **Backend:** ASP.NET Core 10 Web API, C#, Entity Framework Core (Code First), AutoMapper, BCrypt.Net, Swashbuckle (Swagger)
- **Database:** SQL Server Express (`localhost\SQLEXPRESS`) / MS SQL Server (MonsterASP.NET)
- **Frontend:** React.js (Vite), Tailwind CSS v4, React Router DOM, Axios, React Toastify
- **Deployment:** MonsterASP.NET (Backend + SQL Server) and Netlify (Frontend)

## Architecture

```text
React (Vite + Tailwind CSS)
         │  Axios + JWT Bearer Token
         ▼
ASP.NET Core Web API (Controllers + Global Exception Middleware)
         │
         ▼
   Services Layer (Business Logic + AutoMapper)
         │
         ▼
 Repositories Layer (LINQ + Filtering + Sorting + Pagination)
         │
         ▼
Entity Framework Core (ApplicationDbContext)
         │
         ▼
    SQL Server (Tables, Views, Functions, Stored Procedures)
```

## Project Structure

```text
Emp-Management/
├── backend/
│   └── EmployeeManagement.API/
│       ├── Controllers/
│       ├── Data/
│       ├── DTOs/
│       ├── Helpers/
│       ├── Mappings/
│       ├── Middleware/
│       ├── Migrations/
│       ├── Models/
│       ├── Repositories/
│       ├── Services/
│       ├── appsettings.json
│       └── Program.cs
├── database/
│   └── sql_objects.sql
├── frontend/
│   ├── public/
│   │   └── _redirects
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
└── README.md
```

## Database Schema

- **Users** (`Id`, `FullName`, `Email` [Unique], `PasswordHash`, `Role`, `CreatedAt`)
- **Departments** (`DepartmentId`, `DepartmentName` [Unique], `Description`)
- **Employees** (`EmployeeId`, `EmployeeCode` [Unique], `FirstName`, `LastName`, `Email` [Unique], `Phone`, `Gender`, `DateOfBirth`, `DepartmentId` [FK → Departments], `Designation`, `Salary`, `DateOfJoining`, `Status` [Indexed], `Address`, `ProfileImage`, `CreatedAt`, `UpdatedAt`)

### SQL Objects (`database/sql_objects.sql`)

- **Views (2):** `EmployeeDepartmentView`, `DepartmentEmployeeSummaryView`
- **Functions (2):** `fn_GetDepartmentEmployeeCount`, `fn_GetEmployeeFullName`
- **Stored Procedures (3):** `sp_GetEmployeesByDepartment`, `sp_AddEmployee`, `sp_UpdateEmployeeStatus`

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user and return JWT |
| POST | `/api/auth/login` | Public | Authenticate user and return JWT |
| GET | `/api/dashboard/summary` | Auth | Total, Active, Inactive & department headcounts |
| GET | `/api/departments` | Auth | List all departments with employee counts |
| GET | `/api/departments/{id}` | Auth | Get a single department by ID |
| POST | `/api/departments` | Admin | Create a new department |
| PUT | `/api/departments/{id}` | Admin | Update an existing department |
| DELETE | `/api/departments/{id}` | Admin | Delete an empty department |
| GET | `/api/employees` | Auth | Search, filter, sort & paginate employees |
| GET | `/api/employees/{id}` | Auth | Get employee details by ID |
| POST | `/api/employees` | Admin | Create a new employee |
| PUT | `/api/employees/{id}` | Admin | Update an employee |
| PATCH | `/api/employees/{id}/status` | Admin | Toggle employee status (`Active` / `Inactive`) |
| DELETE | `/api/employees/{id}` | Admin | Delete an employee |

## Local Setup

### 1. Backend Setup

```bash
cd backend/EmployeeManagement.API
dotnet restore
dotnet ef database update
dotnet run
```

The API runs locally on `http://localhost:5149` and Swagger UI is available at `http://localhost:5149/swagger`.

### 2. SQL Server Objects

1. Open **SQL Server Management Studio (SSMS)** and connect to `localhost\SQLEXPRESS` (check **Trust Server Certificate**).
2. Open `database/sql_objects.sql` and press **F5** to execute it against `EmployeeManagementDB`.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:5149/api
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser, register an **Admin** account, and start managing departments and employees.

## Deployment

- **Backend & SQL Server (MonsterASP.NET):**
  1. Run `dotnet publish -c Release -o ./publish` inside `backend/EmployeeManagement.API`.
  2. Update the production connection string and JWT key in `appsettings.json`.
  3. Upload the contents of `./publish` to MonsterASP.NET.
  4. Run the EF Core migration script and `database/sql_objects.sql` against the remote SQL Server database in SSMS.
- **Frontend (Netlify):**
  1. Add `/* /index.html 200` inside `frontend/public/_redirects` for SPA routing.
  2. Import the GitHub repository in Netlify with base directory `frontend`, build command `npm run build`, and publish directory `frontend/dist`.
  3. Set the environment variable `VITE_API_BASE_URL` to `https://<your-api-domain>.runasp.net/api`.
