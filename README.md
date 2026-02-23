# Blog Dashboard - MongoDB Atlas Project

A full-stack blog dashboard application with React frontend and Node.js backend connected to MongoDB Atlas.

## Features

- ✅ Create, Read, Update, Delete (CRUD) blog posts
- ✅ MongoDB Atlas cloud database integration
- ✅ Modern React frontend with hooks
- ✅ RESTful API with Express.js
- ✅ Draft and Published post statuses
- ✅ Responsive design
- ✅ Real-time updates

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)
- npm or yarn package manager

## Setup Instructions

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (Free M0 tier)
4. Click "Connect" on your cluster
5. Add your IP address to the whitelist (or allow access from anywhere: 0.0.0.0/0)
6. Create a database user with password
7. Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`)

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and add your MongoDB connection string
# Edit .env file with your actual MongoDB Atlas credentials

# Start the backend server
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (open new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
blog-dashboard/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   └── Post.js            # Post schema/model
│   ├── routes/
│   │   └── posts.js           # API routes
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PostList.jsx   # Display all posts
│   │   │   ├── PostForm.jsx   # Create/Edit form
│   │   │   └── PostItem.jsx   # Single post card
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose ODM
- dotenv for environment variables
- CORS for cross-origin requests

### Frontend
- React 18
- Vite (build tool)
- Axios (HTTP client)
- Modern CSS with gradients and animations

## Troubleshooting

### Connection Issues

If you can't connect to MongoDB Atlas:
1. Check your IP is whitelisted in Atlas
2. Verify credentials in .env file
3. Ensure connection string is correct
4. Check if cluster is active

### CORS Errors

- Make sure the backend CORS is enabled
- Verify API_URL in App.jsx matches your backend URL

### Port Already in Use

If port 5000 or 3000 is occupied:
- Change PORT in backend/.env
- Change port in frontend/vite.config.js

## Future Enhancements

- Add user authentication
- Implement categories and tags
- Add image upload functionality
- Implement search and filtering
- Add pagination
- Deploy to cloud platforms

## License

MIT License - Feel free to use this project for learning purposes!