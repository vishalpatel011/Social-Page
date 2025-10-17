# IndiaBuys User Manager

A full-stack user management application with follow/unfollow functionality, built with React and Express.js.

## 🚀 Features

- ✨ Create, Read, Update, Delete (CRUD) user profiles
- 👥 Follow/Unfollow users functionality
- 📸 Profile photo upload with base64 storage
- 📊 Real-time follower/following counts
- 🎨 Modern UI with Tailwind CSS (Blue & Sky theme)
- 🔥 Firebase integration for file uploads
- 💾 MySQL database with Knex.js ORM

## 🛠️ Tech Stack

### Frontend
- **React** 19.2.0 - UI framework
- **React Router** 7.9.4 - Navigation
- **Tailwind CSS** 3.x - Styling
- **Axios** 1.12.2 - HTTP client
- **Lucide React** - Icons
- **Firebase** 12.4.0 - File uploads

### Backend
- **Express.js** - Node.js web framework
- **MySQL** - Database
- **Knex.js** - SQL query builder
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL server
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd IndiaBuys-Assessment
   ```

2. **Backend Setup**
   ```bash
   cd user-manager-backend
   npm install
   ```

   Create a MySQL database and update `knexfile.js` with your credentials:
   ```javascript
   {
     client: 'mysql2',
     connection: {
       host: 'localhost',
       user: 'root',
       password: 'your_password',
       database: 'user_manager'
     }
   }
   ```

   Run migrations:
   ```bash
   npx knex migrate:latest
   ```

   Start the backend server:
   ```bash
   node index.js
   ```
   Server runs on `http://localhost:4000`

3. **Frontend Setup**
   ```bash
   cd user-manager-frontend
   npm install
   npm start
   ```
   App runs on `http://localhost:3000`

## 🎯 Usage

1. **Create Users**: Click "Create User" button to add new profiles
2. **Switch Profiles**: Use dropdown to select active user
3. **Follow/Unfollow**: Click heart button to follow/unfollow other users
4. **Edit Profile**: Click "Edit My Profile" or edit button on user cards
5. **Delete Users**: Click delete button with confirmation

## 📁 Project Structure

```
IndiaBuys-Assessment/
├── user-manager-backend/
│   ├── index.js              # Express server
│   ├── knexfile.js           # Database configuration
│   ├── package.json
│   └── migrations/           # Database migrations
│       └── 20251016125722_create_users_and_follows_tables.js
│
└── user-manager-frontend/
    ├── public/
    ├── src/
    │   ├── App.js            # Main app component
    │   ├── index.js          # Entry point
    │   ├── index.css         # Tailwind imports
    │   ├── api/
    │   │   └── config.js     # API configuration
    │   ├── firebase/
    │   │   └── config.js     # Firebase setup
    │   └── pages/
    │       ├── DashboardPage.js    # Main dashboard
    │       ├── CreateUserPage.js   # User creation
    │       └── EditUserPage.js     # User editing
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## 🎨 UI Design

- **Color Palette**: White, Sky Blue, Blue
- **Glassmorphism**: Modern glass-like cards with backdrop blur
- **Responsive**: Mobile-first design approach
- **Animations**: Smooth hover effects and transitions

## 🔌 API Endpoints

### Users
- `GET /users` - Get all users with follower counts
- `GET /users/:id` - Get single user
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Following
- `POST /users/:userId/follow` - Follow a user
- `DELETE /users/:userId/follow` - Unfollow a user
- `GET /users/:userId/following-ids` - Get list of followed user IDs

## 🐛 Known Issues

- Profile photos stored as base64 in database (use MEDIUMTEXT column)
- Some ESLint warnings for unused variables

## 📝 License

This project is created for IndiaBuys Assessment.

## 👨‍💻 Author

Your Name

---

**Note**: Make sure to update Firebase configuration and MySQL credentials before running the application.
