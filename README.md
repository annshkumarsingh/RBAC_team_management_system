# RBAC Team Management System

A full-stack MERN + TypeScript application for managing users, teams, roles, and permissions using Role-Based Access Control.

The system supports team-specific role assignment. This means the same user can have different roles in different teams.

Example:

```txt
User A -> Admin  -> Team Alpha
User A -> Viewer -> Team Beta


# Project Structure

RBAC_team_management_system/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      app.ts
      server.ts
      seed.ts
    package.json
    tsconfig.json
    .env

  frontend/
    src/
      api/
      components/
      pages/
      types/
      App.tsx
      main.tsx
    package.json
    tsconfig.json

  .gitignore
  README.md


# Tech Stack
Backend
Node.js
Express.js
TypeScript
MongoDB
Mongoose
Frontend
React
TypeScript
Vite
Native Fetch API


Core Features
Create users
Search users by name or email
Create teams
Search teams
Create permissions
Create roles
Assign permissions to roles
Add user to team
Remove user from team
Assign role to a user inside a specific team
Fetch permissions for a selected user and selected team
Display permissions dynamically in frontend
Supports multiple roles per user within a team
Permission middleware support on backend
Pagination support for users and teams


User + Team = TeamMembership
TeamMembership has Roles
Roles have Permissions


Visual relationship:
User
  |
  | userId
  v
TeamMembership
  ^
  | teamId
Team

TeamMembership
  |
  | roleIds
  v
Role
  |
  | permissionIds
  v
Permission



Important Design Decision

This project does not store role directly inside the user.

Wrong design:

User {
  name,
  email,
  role: "Admin"
}

Correct design:

TeamMembership {
  user,
  team,
  roles
}

This allows:

User A -> Admin  -> Team Alpha
User A -> Viewer -> Team Beta


Backend Setup

Go to the backend directory:

cd backend

Install dependencies:

npm install

Create a .env file inside backend/:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/team_rbac_assignment
CLIENT_URL=http://localhost:5173

Run the seed script to create default permissions and roles:

npm run seed

Start backend server:

npm run dev

Backend will run on:

http://localhost:5000

Health check:

GET http://localhost:5000/health



Frontend Setup

Go to the frontend directory:

cd frontend

Install dependencies:

npm install

Start frontend:

npm run dev

Frontend will usually run on:

http://localhost:5173

Backend API Endpoints
Users
Method	Endpoint	Description
POST	/api/users	Create user
GET	/api/users?search=abc&page=1&limit=20	Get users with search and pagination

Example create user body:

{
  "name": "User A",
  "email": "usera@example.com"
}
Teams
Method	Endpoint	Description
POST	/api/teams	Create team
GET	/api/teams?search=alpha&page=1&limit=20	Get teams with search and pagination

Example create team body:

{
  "name": "Team Alpha",
  "description": "Engineering team"
}
Permissions
Method	Endpoint	Description
POST	/api/permissions	Create permission
GET	/api/permissions	Get permissions

Example create permission body:

{
  "key": "CREATE_TASK",
  "label": "Create Task",
  "description": "Can create new tasks"
}
Roles
Method	Endpoint	Description
POST	/api/roles	Create role
GET	/api/roles	Get roles
PATCH	/api/roles/:roleId/permissions	Assign permissions to role

Example create role body:

{
  "name": "Admin",
  "description": "Full access",
  "permissions": ["permissionId1", "permissionId2"]
}
Membership
Method	Endpoint	Description
POST	/api/memberships	Add user to team
DELETE	/api/memberships	Remove user from team
POST	/api/memberships/assign-role	Assign role to user in team
PATCH	/api/memberships/assign-role	Update role assignment
GET	/api/memberships/permissions?userId=USER_ID&teamId=TEAM_ID	Get user permissions in a team

Example assign role body:

{
  "userId": "USER_ID",
  "teamId": "TEAM_ID",
  "roleIds": ["ROLE_ID"]
}
Permission Resolution Flow

When a user and team are selected in the frontend:

Selected User + Selected Team
        ↓
Find TeamMembership
        ↓
Get roles for that membership
        ↓
Get permissions attached to those roles
        ↓
Return permissions to frontend
        ↓
Display permission cards
Default Seeded Permissions

The seed script creates these permissions:

CREATE_TASK
EDIT_TASK
DELETE_TASK
VIEW_ONLY
Default Seeded Roles
Admin
CREATE_TASK
EDIT_TASK
DELETE_TASK
VIEW_ONLY
Manager
CREATE_TASK
EDIT_TASK
VIEW_ONLY
Viewer
VIEW_ONLY
Testing Flow
1. Start MongoDB

For local MongoDB:

mongod

Or use MongoDB Atlas and update MONGO_URI.

2. Start Backend
cd backend
npm install
npm run seed
npm run dev
3. Start Frontend

Open a new terminal:

cd frontend
npm install
npm run dev
4. Create Users

Create users from Postman or API client.

{
  "name": "User A",
  "email": "usera@example.com"
}
{
  "name": "User B",
  "email": "userb@example.com"
}
5. Create Teams
{
  "name": "Team Alpha",
  "description": "Alpha project team"
}
{
  "name": "Team Beta",
  "description": "Beta project team"
}
6. Assign Roles

Example:

{
  "userId": "USER_A_ID",
  "teamId": "TEAM_ALPHA_ID",
  "roleIds": ["ADMIN_ROLE_ID"]
}

Then assign the same user as Viewer in another team:

{
  "userId": "USER_A_ID",
  "teamId": "TEAM_BETA_ID",
  "roleIds": ["VIEWER_ROLE_ID"]
}
7. Fetch Permissions

For Team Alpha:

GET /api/memberships/permissions?userId=USER_A_ID&teamId=TEAM_ALPHA_ID

Expected permissions:

CREATE_TASK
EDIT_TASK
DELETE_TASK
VIEW_ONLY

For Team Beta:

GET /api/memberships/permissions?userId=USER_A_ID&teamId=TEAM_BETA_ID

Expected permissions:

VIEW_ONLY
Frontend Behavior

The frontend provides:

User search
User selection
Team search
Team selection
Role assignment form
Dynamic permission cards

The permission cards update automatically when selected user or selected team changes.

Environment Variables

Backend .env example:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/team_rbac_assignment
CLIENT_URL=http://localhost:5173

Do not commit .env files to GitHub.

Build Commands
Backend
cd backend
npm run build
npm start
Frontend
cd frontend
npm run build
Assignment Checklist
 User creation
 Unique email validation
 Store users in MongoDB
 Create teams
 Create reusable roles
 Create reusable permissions
 Assign permissions to roles
 Add user to team
 Remove user from team
 Assign role to user within a team
 Resolve permissions by user and team
 Show permissions dynamically on frontend
 User search by name/email
 Team search
 Multiple roles per user in a team
 Pagination support
 Permission middleware support
Why This Design Is Scalable

This design keeps each responsibility separate:

Users store user identity
Teams store team details
Permissions store allowed actions
Roles group permissions
TeamMembership connects user + team + role

Because of this, the system can easily support:

Many users
Many teams
Same user in multiple teams
Different roles in different teams
Multiple roles in the same team
Dynamic permission changes without changing code

Author: Annsh Kumar Singh

RBAC Team Management System Assignment