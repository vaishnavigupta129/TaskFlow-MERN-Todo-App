# TaskFlow - MERN Todo App
![TaskFlow Screenshot](screenshot.png)

A full-stack Todo application built with MongoDB, Express, React and Node.js. Users can create, update, delete and track tasks with due dates and priority.

## Features
- User Authentication with JWT and bcrypt
- Create, Read, Update and Delete tasks
- Mark tasks as completed / pending
- Due date and priority (Low, Medium, High)
- Filter tasks by status and priority
- Protected routes - user can see only their own tasks
- Responsive UI built with React

## Tech Stack
| Layer | Technology |
| --- | --- |
| Frontend | React, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |

## How to Run

**1. Clone the repo**
```bash
git clone https://github.com/vaishnavigupta129/TaskFlow-MERN-Todo-App.git
cd TaskFlow-MERN-Todo-App
```

**2. Backend**
```bash
cd backend
npm install
```
Create `.env` in backend folder:
```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=5000
```
```bash
npm run dev
```

**3. Frontend**
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`

## Code Examples

**1. User Registration - bcrypt**
```js
const hashedPassword = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hashedPassword });
```

**2. JWT Token Generation**
```js
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
```

**3. Create Task - Protected Route**
```js
const task = await Task.create({
  title, description, dueDate, priority,
  user: req.user._id
});
```

**4. Get User Tasks**
```js
const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
```

**5. Update Task Status**
```js
const task = await Task.findByIdAndUpdate(id, { completed }, { new: true });
```

## Folder Structure
```
TaskFlow-MERN-Todo-App/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    ├── src/
    └── index.html
```
## AI Development Experience - Code0

I used Code0 VS Code Extension during development for the following tasks:

**1. Understanding Project Structure**
Code0 helped me understand how frontend and backend are connected. I independently verified the flow by checking API routes and testing manually.

**2. Component Development**
Used Code0 to create the TaskCard and Dashboard components. I verified the UI myself and fixed styling issues.

**3. API Creation**
Used Code0 to draft the Auth and Task API routes. I tested each API on Postman and fixed validation errors myself.

**4. Debugging**
When JWT token was not verifying, Code0 helped me find the error in middleware. I verified the fix by logging in again.

**5. Refactoring**
Used Code0 to refactor repeated code in controllers. I tested all workflows after refactoring to ensure nothing broke.

## Testing & Limitations
- Tested signup, login, create task, update task, delete task and filter workflows.
- Tested APIs on Postman for success and error cases.
- Known limitation: Forgot password feature is not implemented yet. Email notifications are not included.

## Architecture
Frontend (React) -> Express API -> MongoDB. JWT is used for authentication. Each task is linked to a user, so users see only their own tasks.

## Author
**Vaishnavi Gupta** - MCA, CSJM University Kanpur  
GitHub: github.com/vaishnavigupta129
