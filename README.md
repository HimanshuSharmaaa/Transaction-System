# Bank Management System

A secure and scalable backend system for managing users, financial accounts, and transactions using a ledger-based architecture.

The application follows a **Single Source of Truth (SSOT)** approach, where the Ledger Model acts as the central record of all financial activities. Accounts and transactions work together to maintain accurate financial records, improve consistency, and provide a reliable transaction history.

---

## ✨ Highlights

- **Ledger-Based Architecture:** Ledger acts as the single source of truth for financial records.
- **Account Management:** Create and manage multiple financial accounts.
- **Transaction Management:** Handle deposits, withdrawals, transfers, and other financial activities.
- **Initial Balance Management:** Automatically record initial account balances through ledger transactions.
- **User Authentication:** Secure login and registration using JWT.
- **Role-Based Authorization:** Restrict system-level operations to authorized system users.
- **Token Blacklisting:** Support token invalidation during logout.
- **Password Security:** Secure password hashing using bcrypt.
- **Input Validation:** Validate incoming API requests.
- **Centralized Authentication:** Reusable middleware for authentication and authorization.
- **Transaction History:** Maintain a traceable record of financial activities.
- **RESTful API:** Organized API endpoints for different application resources.

---

## 🏗️ Architecture Overview

The system follows a ledger-centric architecture.

### Single Source of Truth: Ledger Model

The Ledger Model is the core of the financial system.

Instead of relying only on account balance fields, financial activities are recorded as ledger entries. These entries provide an auditable history of financial changes.

**Core principle:**

> Every financial movement should be represented by a ledger entry.

The ledger is responsible for maintaining the historical financial record and providing the foundation for calculating account balances.

### Main Models

| Model | Responsibility |
|---|---|
| Ledger Model | Central source of truth for financial records. |
| Account Model | Stores account information and account-related details. |
| Transaction Model | Stores transaction information and transaction metadata. |
| User Model | Manages user information and authentication. |
| Blacklist Model | Stores invalidated JWT tokens. |

---

## 🗄️ Database Models

### 1. Ledger Model

The Ledger Model is the most important component of the application.

It maintains the financial records associated with account activities.

**Responsibilities:**
- Maintain financial entries.
- Record account-related financial movements.
- Preserve transaction history.
- Provide an auditable financial record.
- Support balance calculations.
- Maintain consistency between financial operations.

**Architecture principle:**

The ledger should be the authoritative source for financial balances. Any cached or stored balance in the Account Model should be treated as a derived value and reconciled against ledger entries.

### 2. Account Model

The Account Model represents a financial account belonging to a user.

**Responsibilities:**
- Create and manage financial accounts.
- Associate accounts with users.
- Maintain account details.
- Track account status.
- Provide account information.
- Connect accounts with their ledger entries.

### 3. Transaction Model

The Transaction Model represents financial transactions performed within the application.

**Responsibilities:**
- Store transaction details.
- Identify transaction types.
- Associate transactions with accounts.
- Track transaction status.
- Maintain transaction references.
- Support transaction history and tracking.

Possible transaction types include:

- Initial amount
- Deposit
- Withdrawal
- Transfer
- Adjustment

### 4. User Model

The User Model manages application users and their authentication information.

**Responsibilities:**
- User registration.
- User login.
- Password hashing.
- User profile management.
- JWT-based authentication.
- System user identification.
- User-account association.

### 5. Blacklist Model

The Blacklist Model maintains invalidated authentication tokens.

**Responsibilities:**
- Store logged-out JWT tokens.
- Prevent reuse of invalidated tokens.
- Support secure logout functionality.

---

## 🔐 Authentication & Middlewares

The application uses JWT-based authentication and reusable middleware.

### Authentication

- JWT token generation during login.
- Token verification for protected routes.
- Token extraction from cookies or Authorization headers.
- Token expiration handling.
- Token blacklist verification.

### Middlewares

| Middleware | Responsibility |
|---|---|
| `isLoggedIn` | Ensures the user is authenticated. |
| `isSystemUser` | Ensures the authenticated user has system-user privileges. |
| `authenticate` | Shared authentication and authorization logic. |
| Validation Middleware | Validates incoming request data. |

### Authentication Flow

1. User logs in using email and password.
2. Password is verified using bcrypt.
3. A JWT token is generated.
4. The token is stored in an HTTP cookie.
5. Protected routes verify the JWT.
6. The user is retrieved from the database.
7. Blacklisted tokens are rejected.
8. Authorized requests proceed to the controller.

---

## 🚀 Core Business Logic

### 1. createAccount

Responsible for creating a new financial account.

**Responsibilities:**
- Validate account creation details.
- Associate the account with the authenticated user.
- Create the account record.
- Initialize the account according to the application's business rules.
- Return the created account details.

### 2. createInitialAmountTransaction

Responsible for recording the initial amount associated with a newly created account.

**Responsibilities:**
- Validate the initial amount.
- Create an initial transaction record.
- Generate the corresponding ledger entry.
- Associate the transaction with the account.
- Maintain financial consistency.

### 3. createTransaction

Responsible for processing subsequent financial transactions.

**Responsibilities:**
- Validate transaction details.
- Verify account ownership and permissions.
- Validate transaction amount.
- Check account and transaction status.
- Create the transaction record.
- Generate the corresponding ledger entries.
- Ensure financial consistency.
- Return transaction details.

**Important:** Financial transaction creation should be atomic. Use MongoDB sessions and transactions where supported so that transaction and ledger records cannot become partially committed.

---

## 🌐 API Endpoints

The following is a suggested API organization. Update paths and methods according to your actual Express routes.

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate user | Public |
| POST | `/api/auth/logout` | Logout user | Authenticated |
| GET | `/api/auth/profile` | Get logged-in user details | Authenticated |

### Account APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/account/create` | Create a new account | Authenticated |
| GET | `/api/account` | Get user accounts | Authenticated |
| GET | `/api/account/:id` | Get account details | Authenticated |
| PUT | `/api/account/:id` | Update account details | Authenticated |

### Transaction APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/transaction/initial` | Create initial amount transaction | Authenticated |
| POST | `/api/transaction/create` | Create a financial transaction | Authenticated |
| GET | `/api/transaction` | Get transaction history | Authenticated |
| GET | `/api/transaction/:id` | Get transaction details | Authenticated |

### Ledger APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/ledger` | Get ledger records | Authenticated |
| GET | `/api/ledger/:accountId` | Get account ledger history | Authenticated |
| GET | `/api/ledger/balance/:accountId` | Get ledger-derived account balance | Authenticated |

### System User APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/system/users` | Get all users | System User |
| GET | `/api/system/accounts` | Get all accounts | System User |
| GET | `/api/system/transactions` | Get all transactions | System User |
| GET | `/api/system/ledger` | Access system-wide ledger records | System User |

---

## 🔄 Financial Transaction Flow

The general financial workflow follows this structure:

### Account Creation Flow

1. User requests account creation.
2. Backend validates the request.
3. Account Model creates the account.
4. Initial amount is processed if provided.
5. Transaction Model records the initial transaction.
6. Ledger Model records the corresponding financial entry.
7. Account information is returned.

### Normal Transaction Flow

1. User initiates a transaction.
2. Backend validates the request.
3. Account ownership and permissions are checked.
4. Transaction details are prepared.
5. Transaction Model records the transaction.
6. Ledger Model records the financial movement.
7. Database changes are committed atomically.
8. Transaction response is returned.

---

## 🛡️ Security Features

- Password hashing with bcrypt.
- JWT authentication.
- Protected API endpoints.
- System-user authorization.
- Token blacklist verification.
- Request validation.
- Secure cookie configuration.
- Consistent error handling.
- User ownership verification.

---

## 🧰 Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

---

## 📁 Project Structure

Suggested project structure:

```text
project/
│
├── config/
│   └── config.config.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── account.controller.js
│   ├── transaction.controller.js
│   └── ledger.controller.js
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── isLoggedIn.middleware.js
│   ├── isSystemUser.middleware.js
│   └── validation.middleware.js
│
├── models/
│   ├── userModel.model.js
│   ├── accountModel.model.js
│   ├── transactionModel.model.js
│   ├── ledgerModel.model.js
│   └── blackList.model.js
│
├── routes/
│   ├── auth.routes.js
│   ├── account.routes.js
│   ├── transaction.routes.js
│   └── ledger.routes.js
│
├── services/
│   ├── account.service.js
│   ├── transaction.service.js
│   └── ledger.service.js
│
├── validators/
│
├── config/
│
├── app.js
├── server.js
├── package.json
└── .env
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Never commit your `.env` file to version control.

---

## ▶️ Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create the `.env` file and configure your MongoDB connection and JWT secret.

### 5. Start the server

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

## 🎯 Design Principles

1. **Single Source of Truth:** Ledger records are authoritative for financial data.
2. **Data Consistency:** Financial operations should be atomic.
3. **Separation of Concerns:** Models, controllers, services, and middleware have distinct responsibilities.
4. **Security First:** Authentication and authorization protect sensitive resources.
5. **Auditability:** Financial activities should remain traceable.
6. **Scalability:** The architecture supports adding more account and transaction features.
7. **Reliability:** Financial records should never be silently lost or partially updated.

---

## 🔮 Future Improvements

- Double-entry bookkeeping.
- Account reconciliation.
- Transaction reversal and refund support.
- Advanced financial reporting.
- Pagination and filtering.
- Transaction idempotency.
- Audit logs.
- Role-based access control.
- Automated ledger reconciliation.
- Rate limiting.
- Unit and integration testing.

---

## 📌 Core Philosophy

**The Ledger is the Single Source of Truth.**

Accounts represent financial entities, transactions represent financial activities, and ledger entries provide the authoritative record of financial movements.

The goal is to maintain a system where every financial operation is traceable, consistent, secure, and auditable.

---

**Built with Node.js, Express.js, MongoDB, and Mongoose.**
