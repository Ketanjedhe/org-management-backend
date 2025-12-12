
# 📌 **Organization Management Backend (Multi-Tenant Architecture)**

This project is a backend service built for managing organizations in a **multi-tenant architecture**, as required in the *Backend Developer Intern Assignment*.
Each organization gets its own dynamic MongoDB collection, while a Master Database maintains global metadata.

The system supports:

* ✔ Creating organizations
* ✔ Managing organization metadata
* ✔ Dynamic MongoDB collection generation
* ✔ Admin authentication using JWT
* ✔ Updating and deleting organizations securely

---

# 🚀 **Tech Stack**

| Component             | Technology           |
| --------------------- | -------------------- |
| Backend Framework     | Node.js + Express    |
| Database              | MongoDB + Mongoose   |
| Authentication        | JWT (JSON Web Token) |
| Password Hashing      | bcrypt               |
| Environment Variables | dotenv               |

---

# 📂 **Folder Structure**

```
org-management-backend/
│── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── org.controller.js
│   │   └── admin.controller.js
│   ├── routes/
│   │   ├── org.routes.js
│   │   └── admin.routes.js
│   ├── services/
│   │   ├── org.service.js
│   │   └── admin.service.js
│   ├── middlewares/
│   │   └── auth.js
│   └── app.js
│── .env
│── package.json
│── README.md
```

---

# ⚙️ **Environment Variables**

Create a `.env` file in the project root:

```
MONGO_URI=mongodb://127.0.0.1:27017/org_management
JWT_SECRET=yourSecretKey
```

---

# 🚀 **Setup & Installation**

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd org-management-backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the server

```bash
npm run start
```

Or using nodemon:

```bash
npm run dev
```

### Expected Output:

```
MongoDB Connected
Server running on 5000
```

---

# 📌 **API Documentation**

---

## 🟦 **1. Create Organization**

### Endpoint

```
POST /org/create
```

### Request Body

```json
{
  "organization_name": "companyA",
  "email": "admin@example.com",
  "password": "123456"
}
```

### Response

* Creates admin user
* Creates `org_<organization_name>` collection
* Stores metadata in Master DB

---

## 🟦 **2. Get Organization**

### Endpoint

```
GET /org/get?organization_name=companyA
```

### Response

```json
{
  "org": {
    "organization_name": "companyA",
    "collection_name": "org_companya",
    "admin_user": "..."
  }
}
```

---

## 🟦 **3. Admin Login**

### Endpoint

```
POST /admin/login
```

### Request Body

```json
{
  "email": "admin@example.com",
  "password": "123456"
}
```

### Response

```json
{
  "token": "jwt-token"
}
```

---

## 🟦 **4. Update Organization**

### Endpoint

```
PUT /org/update
```

### Headers:

```
Authorization: Bearer <token>
```

### Request Body

```json
{
  "organization_name": "companyA",
  "email": "newadmin@example.com",
  "password": "newPassword"
}
```

### Response

Creates a new dynamic collection:

```
org_companya_updated
```

---

## 🟦 **5. Delete Organization**

### Endpoint

```
DELETE /org/delete
```

### Headers:

```
Authorization: Bearer <token>
```

### Request Body

```json
{
  "organization_name": "companyA"
}
```

### Response

```json
{
  "success": true,
  "message": "Organization deleted"
}
```

---

# 🏗 **High-Level Architecture**

```
                         ┌──────────────────────────────┐
                         │        Client / Postman       │
                         │   (Sends API Requests)        │
                         └───────────────┬───────────────┘
                                         │
                                         ▼
                         ┌────────────────────────────────┐
                         │        Express Server           │
                         │        (Node.js Backend)        │
                         └───────────────┬────────────────┘
                                         │
         ┌───────────────────────────────┼──────────────────────────────┐
         │                               │                              │
         ▼                               ▼                              ▼
┌──────────────────┐        ┌────────────────────┐       ┌─────────────────────┐
│ Org Controller    │        │ Admin Controller   │       │ Auth Middleware     │
│ (org.routes.js)   │        │ (admin.routes.js)  │       │ (JWT Validation)    │
└──────────┬────────┘        └──────────┬─────────┘       └──────────┬──────────┘
           │                             │                            │
           ▼                             ▼                            ▼
┌──────────────────┐        ┌────────────────────┐        ┌─────────────────────┐
│ Org Service       │        │ Admin Service      │        │ Token Verification  │
│ (org.service.js)  │        │ (admin.service.js) │        │ (auth.js)           │
└──────────┬────────┘        └──────────┬─────────┘        └──────────┬──────────┘
           │                             │                            │
           ▼                             ▼                            ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                         Master Database (MongoDB)                             │
│                                                                               │
│  Collections:                                                                  │
│   - organizations (metadata)                                                   │
│   - adminusers (admin details)                                                 │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘
                                         │
                                         ▼
                         ┌────────────────────────────────┐
                         │ Dynamic Collections Per Org     │
                         │ Example: org_companyA           │
                         │ Auto-created at /org/create     │
                         └────────────────────────────────┘
```

---

# 📝 **Design Choices & Trade-Offs**

---

## **1. Multi-Tenant Architecture using Dynamic Collections**

Each organization gets its own MongoDB collection:

```
org_<organization_name>
```

### ✔ Advantages

* Strong data isolation
* High security
* Easy per-organization backup
* Flexible schema

### ❌ Trade-Offs

* Too many collections can reduce MongoDB performance
* Harder cross-tenant analytics
* More complex migrations

---

## **2. Master Database Approach**

Stores:

* Organization metadata
* Admin user reference
* Collection mapping

### ✔ Advantages

* Centralized control
* Fast lookup
* Lightweight design

### ❌ Trade-Off

* Single point of failure

---

## **3. JWT-Based Authentication**

### ✔ Advantages

* Stateless
* Fast validation
* Ideal for microservices

### ❌ Trade-Offs

* Cannot force-expire tokens
* JWT secret must be protected

---

## **4. Password Hashing with bcrypt**

### ✔ Advantages

* Secure
* Salted hashing
* Protects admin credentials

### ❌ Trade-Off

* Computationally slower (intentionally)

---

## **5. Modular Controller → Service → Database Architecture**

### ✔ Advantages

* Clean separation of concerns
* Easy maintenance
* Reusable service layer

### ❌ Trade-Off

* More files compared to simple MVC

---

## **6. Scalability**

Good for:

* SaaS apps
* Multi-tenant systems
* Medium/large business apps

May require enhancements for:

* Thousands of tenants
* Heavy analytics workloads

---

# 🏁 **Conclusion**

The architecture is clean, secure, and scalable.
It fits well for multi-tenant SaaS systems and can evolve into microservices or database-per-tenant models.

Your backend implementation + testing makes this assignment **complete and production-ready**.
