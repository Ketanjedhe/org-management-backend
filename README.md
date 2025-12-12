📌 Organization Management Backend (Multi-Tenant Architecture)

This project is a backend service built for managing organizations in a multi-tenant architecture, as per the Backend Developer Intern Assignment.
Each organization gets its own dynamic MongoDB collection, while a Master Database maintains global metadata.

The system supports:

✔ Creating organizations

✔ Managing organization metadata

✔ Dynamic MongoDB collection creation

✔ Admin authentication using JWT

✔ Updating and deleting organizations securely

🚀 Tech Stack
Component	Technology
Backend Framework	Node.js + Express
Database	MongoDB + Mongoose
Authentication	JWT (JSON Web Token)
Password Hashing	bcrypt
Environment Variables	dotenv
📂 Folder Structure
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

⚙️ Environment Variables

Create a .env file in the project root:

MONGO_URI=mongodb://127.0.0.1:27017/org_management
JWT_SECRET=yourSecretKey

🚀 Setup & Installation
1️⃣ Clone the repository
git clone <your-repo-url>
cd org-management-backend

2️⃣ Install dependencies
npm install

3️⃣ Start the server
npm run start


If using nodemon:

npm run dev

Expected Output:
MongoDB Connected
Server running on 5000

📌 API Documentation
🟦 1. Create Organization

POST /org/create

Request Body:
{
  "organization_name": "companyA",
  "email": "admin@example.com",
  "password": "123456"
}

Response:

Creates admin user

Creates org_<orgname> collection

Stores metadata in Master DB

🟦 2. Get Organization

GET /org/get?organization_name=companyA

Response:
{
  "org": {
    "organization_name": "companyA",
    "collection_name": "org_companya",
    "admin_user": "..."
  }
}

🟦 3. Admin Login

POST /admin/login

Request Body:
{
  "email": "admin@example.com",
  "password": "123456"
}

Response:
{
  "token": "jwt-token"
}

🟦 4. Update Organization

PUT /org/update

Headers:
Authorization: Bearer <token>

Body:
{
  "organization_name": "companyA",
  "email": "newadmin@example.com",
  "password": "newPassword"
}

Response:

Creates a new dynamic collection:

org_companya_updated

🟦 5. Delete Organization

DELETE /org/delete

Headers:
Authorization: Bearer <token>

Request Body:
{
  "organization_name": "companyA"
}

Response:
{
  "success": true,
  "message": "Organization deleted"
}

🏗 High-Level Architecture
Client App
      │
      ▼
Express API
      │
 ┌───────────────┬──────────────────┐
 │               │                  │
 ▼               ▼                  ▼
Org Controller   Admin Controller   Auth Middleware
 │               │
 ▼               ▼
Org Service     Admin Service
 │               │
 ▼               ▼
Master Database (MongoDB)
 │
 └── Dynamic Collections (org_<name>)

📝 Design Notes (Summary)
✔ Why Multi-Tenant Collection Structure?

Isolates each organization's data

Easy to scale horizontally

Allows different schemas per organization if needed

✔ Trade-offs

Too many collections can affect MongoDB performance

Harder to perform cross-org analytics

Migration and maintenance overhead

✔ Why JWT for Authentication?

Lightweight

Works perfectly for stateless APIs

Easy to integrate with role-based access

🧪 Testing

You can test using:

Postman

Thunder Client (VS Code)

All endpoints tested successfully.

🎯 Assignment Status: COMPLETE ✔

This README + your working code is ready for submission.




📝 Design Choices Explanation
1. Multi-Tenant Architecture using Dynamic Collections

Each organization gets its own MongoDB collection:

org_<organization_name>

✔ Advantages

Data Isolation: Each tenant’s data is isolated from others.

Flexible Schema: Each collection can evolve separately.

Improved Security: One tenant cannot access another tenant’s data.

Easy Data Backup: You can back up data for a single organization quickly.

❌ Trade-Offs

Too many collections: MongoDB performance may degrade with thousands of collections.

Hard cross-tenant analytics: Aggregations across tenants require reading multiple collections.

Complex migrations: Changes must be applied to all dynamic collections.

2. Master Database Approach

A centralized master database stores:

Organization metadata

Admin credentials

Collection mapping

Connection details

✔ Advantages

Centralized Lookup: Easy to fetch organization details.

Simple Admin Management: Admin records stay in one place.

Lightweight: Only metadata is stored — no heavy documents.

❌ Trade-Off

Master DB becomes a single point of failure

Must be monitored and scaled properly.

3. Using JWT for Authentication

JWT tokens are used to secure Admin operations.

✔ Advantages

Stateless authentication (no need to store sessions).

Easy to validate on each request.

Lightweight and fast.

❌ Trade-offs

Tokens cannot be force-expired unless using a blocklist.

Need to protect secret key in environment variables.

4. Password Hashing using bcrypt

Admin passwords are securely hashed before storing.

✔ Why bcrypt?

Resistant to brute-force attacks

Uses salt automatically

Industry standard for credential hashing

Trade-off

Slightly slower than SHA algorithms (but intentionally for security)

5. Modular Code Architecture (Controller → Service → Database Layer)
✔ Advantages

Clean separation of concerns

Easy to debug and modify

Services contain all logic → Controllers are thin

Reusable components and better scalability

❌ Trade-off

Slightly more initial setup compared to writing all logic in routes

More files, but cleaner in long-term projects

6. Scalability Choices

This system is designed to scale as new organizations are added.

✔ Good for:

Medium-scale applications

SaaS products with separated customer data

Scenarios where tenants need isolation

❌ Trade-off

For very large scale systems (10,000+ organizations), you may need:

Sharded MongoDB

Database-per-tenant approach

A microservice architecture

🏁 Conclusion

The chosen architecture provides a clean, secure, and scalable base for a multi-tenant backend system.
It is simple enough for early-stage SaaS platforms and flexible enough to expand into a microservice or sharded architecture in the future.