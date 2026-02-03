# CUDZASO
CRUDZASO is a web application develop by **Ismael Vasco** to manage tasks.
As a user you can manage all you schedule with this application
As a manager you can administrate all the users and tasks

## Objetive
oneapplication dedicated to the management of academic tasks.
The system should enable:
- To users, register, log in and manage their tasks and profile.
- To administrators, manage tasks and monitor system activity.
There is currently no digital system, so a
Complete web application that simulates the actual task management flow using an API
false with JSON Server.

## cope of the project
The coder must-do:
- Simulated authentication system
- Role management (user/admin)
- Fake API consumption with JSON Server
- Management of tasks
- Admin panel with metrics
- Persistence of session
- Clear separation between views according to role
- No real backend required

## Roles of the system
**Role Description**
1. User (user) manages his own tasks
2. Administrator (admin) Manages tasks and monitors activity

## Tech
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (Vanilla, frameworks sin)
- Servidor JSON (false API)
- LocalStorage o SessionStorage (session Manage)


## User module - functionalities
1. Registration
  a. Create new account
  b. Automatically assigned role: user
2. Login
  a. Validate credentials against JSON Server
  b. Save session
3. Task management
  a. List tasks
  b. Create tasks
  c. Edit tasks
  d. Delete tasks
4. My tasks
  a. View only your tasks
  b. Change status (pending, in progress, completed)
5. User profile
  a. View personal information
  b. Close session

---

## Administrator module - functionalities
1. Login (same form)
  a. Detect admin role
  b. Redirect to dashboard
2. Dashboard
  a. Total recorded tasks
  b. Tasks to be completed
  c. Tasks completed
  d. Overall system metrics
3. Task management
  a. View all tasks
  b. Edit any task
  c. Delete tasks
  d. Change states
4. User management (optional bonus)
  a. Viewing registered users

---

### Security rules and logic
- Routes protected by role
- If there is no session redirect to login
- Validate that:
or User just see your tasks
or Admin can see all
- Do not manipulate data directly from the browser without validation
of role

### UI Design
- Follow what is defined in Figma
- Responsive design
- Expected views according to image:
  o Login
  o Registration
  o Management of tasks
  o User Profile
  o Dashboard admin

# Project Structure

```
CRUDZASO
|
|_Backend
  |_db.json
|
|_Frontend
  |_index.html
  |_style.css
  |_modules
    |_fetch.js
  |_windows
    |_admin
      |_index.html
      |_script.js
      |_profile
        |_index.html
        |_script.js
    |_user
      |_index.html
      |_script.js
      |_profile
        |_index.html
        |_script.js
    |_signup
      |_index.html
      |_script.js
  |_.gitignore
```


## Install Json-server

```
Install in Backend directory (/Backend)
1. npm i json-server

execute in terminal in Backend directory (/Backend):
2. npx json-server db.json

```

## Author
Ismael Vasco
