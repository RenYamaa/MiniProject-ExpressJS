# 🚀 Simple To-Do List REST API

This project is a basic implementation of **CRUD (Create, Read, Update, Delete)** functionality for a To-Do List application built with **Node.js** and the **Express.js** framework.  
The data is stored *in-memory* (temporarily in RAM) for demonstration purposes — no external database is used.

This project was created as part of my learning journey to deepen my understanding of **backend development** and the concept of **RESTful APIs**.

---

## 🛠️ Technologies Used

- **Node.js:** JavaScript runtime environment.  
- **Express.js:** Minimalist web framework for Node.js.  
- **JavaScript (ES6+):** Main programming language used.

---

## ⚙️ Installation & Running the Project

Make sure you have **Node.js** and **npm** installed on your system.

### 1. Clone the Repository
```bash
git clone [https://www.youtube.com/watch?v=aEt1k0FjTxc](https://www.youtube.com/watch?v=aEt1k0FjTxc)
cd [PROJECT_FOLDER_NAME]
```

### 2. Install Dependencies
```bash
npm install express
# For development with nodemon:
# npm install -g nodemon
```

### 3. Run The Server
```bash
nodemon server.js
# OR
# node server.js
```

Server will run at **http://localhost:3000/todos**

## 🧪 API Endpoints (Test with Postman or Thunder Client)

This API provides endpoints for managing task data (todos).

### 1. [GET] /todos
Membaca dan mengembalikan semua daftar tugas yang ada.

| Method | URL | Desc |
| :--- | :--- | :--- |
| **GET** | `/todos` | Fetch all tasks. |

### 2. [GET] /todos/:id

Retrieve a specific task by its ID.

| Method  | URL        | Parameter       | Description                  |
| :------ | :--------- | :-------------- | :--------------------------- |
| **GET** | `/todos/1` | `:id` (Task ID) | Fetch a specific task by ID. |

### 3. [POST] /todos

Add a new task to the list.

| Method   | URL      | Body                           | Description                                  |
| :------- | :------- | :----------------------------- | :------------------------------------------- |
| **POST** | `/todos` | `{ "title": "New Task Name" }` | Add a new task. **Response:** `201 Created`. |

### 4. [PUT] /todos/:id

Update an existing task (for example, change its completed status).

| Method  | URL        | Body                    | Description              |
| :------ | :--------- | :---------------------- | :----------------------- |
| **PUT** | `/todos/1` | `{ "completed": true }` | Update a task by its ID. |

### 5. [DELETE] /todos/:id

Delete a task by its ID.

| Method     | URL        | Parameter       | Description                                              |
| :--------- | :--------- | :-------------- | :------------------------------------------------------- |
| **DELETE** | `/todos/1` | `:id` (Task ID) | Delete a task by its ID. **Response:** `204 No Content`. |

## 📝 Personal Note

I only learned a little while working on this project 😄 — but it’s been both fun and meaningful since it’s directly related to topics I’ll be studying next in my coursework.
Sometimes, small projects like this turn out to be the best stepping stones toward mastering something bigger.
