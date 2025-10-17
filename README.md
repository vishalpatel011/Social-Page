# IndiaBuys User Manager 🚀

A modern full-stack social media application with user profiles and follow/unfollow functionality.

## ✨ Features

- 👤 Create, edit, and delete user profiles
- 👥 Follow/Unfollow users
- 📸 Profile photo upload
- 📊 Real-time follower/following counts
- 🎨 Beautiful UI with Blue & Sky theme

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/Screenshot%202025-10-17%20202144.png)

### Edit Profile
![Edit Profile](screenshots/Screenshot%202025-10-17%20202110.png)

## 🛠️ Tech Stack

**Frontend:** React, Tailwind CSS, Axios, Firebase  
**Backend:** Express.js, MySQL, Knex.js

## � Quick Start

### 1. Backend Setup
```bash
cd user-manager-backend
npm install
npx knex migrate:latest
node index.js
```

### 2. Frontend Setup
```bash
cd user-manager-frontend
npm install
npm start
```

### 3. Database Configuration
Update `user-manager-backend/knexfile.js` with your MySQL credentials:
```javascript
connection: {
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'user_manager'
}
```

## 📦 What's Included

- ✅ User CRUD operations
- ✅ Follow/Unfollow system
- ✅ Profile photo uploads
- ✅ Responsive design
- ✅ Modern UI components

## 🎯 Usage

1. Click **"Create User"** to add profiles
2. Select active user from dropdown
3. Click ❤️ to follow/unfollow users
4. Click **"Edit My Profile"** to update your info
5. Use 🗑️ button to delete profiles

## � API Endpoints

- `GET /users` - List all users
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `POST /users/:userId/follow` - Follow user
- `DELETE /users/:userId/follow` - Unfollow user

## ‍💻 Author

Vishal Patel

---

⭐ Star this repo if you find it helpful!
