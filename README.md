# DAB Enterprise LTD - Store Management System (SMS)

**National Practical Exam 2026**  
**Developer:** Tuyubahe Josue  
**Company:** DAB Enterprise LTD — Construction Materials & Building Tools  
**Location:** Kigali, Rwanda

---

## 1. Full Folder Structure

```
Tuyubahe_Josue_National_Practical_Exam_2026/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── stockInRoutes.js
│   │   ├── stockOutRoutes.js
│   │   ├── searchRoutes.js
│   │   └── reportRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── stockInController.js
│   │   ├── stockOutController.js
│   │   ├── searchController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   └── auth.js
│   └── models/
│       ├── index.js
│       ├── User.js
│       ├── StockIn.js
│       └── StockOut.js
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── Sidebar.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Users.jsx
│       │   ├── StockIn.jsx
│       │   ├── StockOut.jsx
│       │   ├── Reports.jsx
│       │   └── NotFound.jsx
│       └── services/
│           ├── api.js
│           ├── authService.js
│           ├── userService.js
│           ├── stockInService.js
│           ├── stockOutService.js
│           └── reportService.js
│
├── database/
│   └── sms.sql
│
└── README.md
```

---

## 2. ERD (Entity Relationship Diagram)

### Explanation

The SMS database has three entities:

| Entity   | Description                                      |
|----------|--------------------------------------------------|
| **users**    | System accounts for login and audit tracking |
| **stockin**  | Records of materials received into the store |
| **stockout** | Records of materials issued from the store   |

**Relationships:**
- One **User** can record many **StockIn** records (1:M)
- One **User** can record many **StockOut** records (1:M)
- Each StockIn/StockOut record is linked to the user who created it via `user_id` (FK)

**Primary Keys:** `user_id`, `stockin_id`, `stockout_id`  
**Foreign Keys:** `stockin.user_id → users.user_id`, `stockout.user_id → users.user_id`

### Mermaid ERD

```mermaid
erDiagram
    USERS ||--o{ STOCKIN : records
    USERS ||--o{ STOCKOUT : records

    USERS {
        int user_id PK
        varchar username UK
        varchar password
        timestamp created_at
    }

    STOCKIN {
        int stockin_id PK
        varchar item_name
        text description
        int quantity_in
        varchar supplier_name
        date stockin_date
        int user_id FK
    }

    STOCKOUT {
        int stockout_id PK
        varchar item_name
        int quantity_out
        date stockout_date
        int user_id FK
    }
```

---

## 3. DFD Level 0 (Context Diagram)

External entities interact with the SMS system processes. All data is stored in the SMS Database.

```mermaid
flowchart LR
    SU[Store User]
    AD[Administrator]
    DB[(SMS Database)]

    subgraph SMS["Store Management System"]
        P1[Login]
        P2[Stock In Management]
        P3[Stock Out Management]
        P4[Reports]
    end

    SU --> P1
    AD --> P1
    SU --> P2
    AD --> P2
    SU --> P3
    AD --> P3
    SU --> P4
    AD --> P4

    P1 <--> DB
    P2 <--> DB
    P3 <--> DB
    P4 <--> DB
```

---

## 4. API Documentation

**Base URL:** `http://localhost:5000/api`  
**Authentication:** Session-based (cookie `connect.sid`). Send credentials with `withCredentials: true`.

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/login` | No | Login with `{ username, password }` |
| POST | `/auth/logout` | No | Destroy session |
| GET | `/auth/check-session` | No | Check if user is logged in |

**Login Response:**
```json
{
  "message": "Login successful",
  "user": { "id": 1, "username": "admin" }
}
```

### Users (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users |
| POST | `/users` | Create user `{ username, password }` |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

### Stock In (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/stockin` | List all (optional `?q=search`) |
| GET | `/stockin/:id` | Get single record |
| POST | `/stockin` | Create record |
| PUT | `/stockin/:id` | Update record |
| DELETE | `/stockin/:id` | Delete record |

**Create Body:**
```json
{
  "item_name": "Cement",
  "description": "50kg bags",
  "quantity_in": 100,
  "supplier_name": "CIMERWA",
  "stockin_date": "2026-06-05"
}
```

### Stock Out (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/stockout/items` | List distinct item names |
| GET | `/stockout` | List all (optional `?q=search`) |
| GET | `/stockout/:id` | Get single record |
| POST | `/stockout` | Create record |
| PUT | `/stockout/:id` | Update record |
| DELETE | `/stockout/:id` | Delete record |

**Validation:** Returns `400` with `"Insufficient stock available"` if quantity exceeds remaining stock.

### Search (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/search/items?q=` | Search by item name, supplier name, or date |

### Reports (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reports/daily-stock-status` | Daily stock status per item |
| GET | `/reports/dashboard-stats` | Dashboard summary statistics |

**Daily Stock Status Response:**
```json
[
  {
    "item_name": "Cement",
    "total_received": 200,
    "total_issued": 50,
    "remaining_stock": 150
  }
]
```

---

## 5. Installation Steps

### Prerequisites

- Node.js (v18+)
- MySQL Server (v8+)
- npm

### Step 1: Clone / Extract Project

Navigate to the project folder:
```bash
cd Tuyubahe_Josue_National_Practical_Exam_2026
```

### Step 2: Setup Database

1. Start MySQL server
2. Import the SQL script:
```bash
mysql -u root -p < database/sms.sql
```

Or use MySQL Workbench to run `database/sms.sql`.

### Step 3: Configure Backend

1. Go to backend folder:
```bash
cd backend
```

2. Copy environment file and edit if needed:
```bash
copy .env.example .env
```

3. Update `.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=SMS
```

4. Install dependencies:
```bash
npm install
```

### Step 4: Setup Frontend

1. Go to frontend folder:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

---

## 6. Run Commands

### Backend
```bash
cd backend
npm install
npm start
```
Server runs at: **http://localhost:5000**

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at: **http://localhost:5173**

### Default Login Credentials

| Username | Password |
|----------|----------|
| admin    | admin123 |

---

## 7. Features Summary

- Session-based authentication (express-session + bcrypt)
- User CRUD management
- Stock In CRUD with search
- Stock Out CRUD with stock validation
- Global search (item name, supplier, date)
- Dashboard with statistics cards
- Daily stock status report with Print & PDF export
- Responsive Bootstrap 5 UI (mobile, tablet, desktop)

---

## 8. Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js (JSX), Bootstrap 5, Axios, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| ORM | Sequelize |
| Auth | express-session, bcrypt |
| State | React Hooks |
| Forms | Controlled Components |

---

*DAB Enterprise LTD — Building Rwanda's Future*
