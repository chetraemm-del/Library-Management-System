# 📚 Library Management System

A full-stack Library Management System designed to manage library operations efficiently, including books, categories, members, users, borrowing, returning, and reports.

The application provides an intuitive interface for managing library resources and tracking borrowing activities. It is built with the MERN stack and deployed to production.

## 🌐 Live Demo

**Website:** https://library-management-system-demo-st3q.vercel.app/

**Backend:**  https://library-system-demo-backend.onrender.com
## Demo Accounts

**Admin**
- Email: `admin@demo.com`
- Password: `admindemo@123`

**Librarian**
- Email: `librarian@demo.com`
- Password: `Librarian@123`


## ✨ Features

- **Authentication & Authorization** – Secure login, logout, and role-based access control.
- **Dashboard** – Overview of library activities and statistics.
- **Book Management** – Create, view, update, and delete books with image uploads.
- **Category Management** – Organize and manage book categories.
- **Member Management** – Manage library members and their information.
- **User Management** – Manage system users and their roles.
- **Borrowing Management** – Record and manage book borrowing transactions.
- **Return Management** – Handle book returns and borrowing records.
- **Reports** – Generate borrowing and library activity reports.
- **Image Storage** – Upload and manage book images using Cloudinary.
- **Responsive UI** – User-friendly interface for different screen sizes.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Axios
- React Router
- Vite
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Cloudinary
- Cookie Parser
- Helmet
- Express Rate Limit

### Tools & Deployment
- Git & GitHub
- MongoDB Atlas
- Cloudinary
- Render
- Vercel
- VS Code

## 📂 Project Structure

```text
Library-system/
│
├── Backend/
│   ├── config/
│   ├── controller/
│   ├── database/
│   ├── guards/
│   ├── helpers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── upload/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/chetraemm-del/Library-Management-System
cd Library-system
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=5000
NODE_ENV=development

MONGO_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_LIFETIME=1d
COOKIE_EXPIRE=1

SUPER_USERNAME=your_super_username
SUPER_EMAIL=your_super_email
SUPER_PASSWORD=your_super_password

LOCAL_DOMAIN=http://localhost:5173
CLIENT_DOMAIN=

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_BASE_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🚀 Deployment

The project is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

## 🔐 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Role-based authorization.
- CORS configuration.
- HTTP security headers with Helmet.
- API rate limiting.
- Environment variables for sensitive credentials.

## 📖 What I Learned

Through this project, I gained practical experience in:

- Building a full-stack application using the MERN stack.
- Designing RESTful APIs with Express.js.
- Managing MongoDB databases using Mongoose.
- Implementing authentication and authorization.
- Handling image uploads with Multer and Cloudinary.
- Managing frontend and backend communication with Axios.
- Configuring CORS and HTTP-only cookies.
- Deploying a full-stack application using Vercel and Render.
- Migrating a local MongoDB database to MongoDB Atlas.
- Managing environment variables in production.

## 👨‍💻 Author

**Chetra**

GitHub: https://github.com/chetraemm-del

---

 If you find this project interesting, feel free to explore the live demo!
