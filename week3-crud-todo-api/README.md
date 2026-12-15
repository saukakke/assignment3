# Week 3 CRUD Todo API

Express.js Todo API for the BeTechified Backend Development Week 3 assignment.

## Run

```bash
npm install
npm start
```

Server runs on http://localhost:3000

## Endpoints

| Method | Route           | Description                          |
|--------|-----------------|--------------------------------------|
| GET    | /todos          | List all todos                       |
| GET    | /todos/active   | List only todos not completed (bonus)|
| GET    | /todos/:id      | Get a single todo                    |
| POST   | /todos          | Create a todo (`task` required)      |
| PUT    | /todos/:id      | Update `task` and/or `completed`     |
| DELETE | /todos/:id      | Delete a todo                        |

## Submit to GitHub

```bash
git init
git add .
git commit -m "Week 3 CRUD todo API"
git branch -M main
git remote add origin https://github.com/<your-username>/week3-crud-todo-api.git
git push -u origin main
```

If you forked the class repo, copy `server.js` into it instead and push to your fork.
