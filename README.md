# 📋 Local Business Directory & Services App

A simple full-stack web application for managing local businesses with CRUD operations using React, Node.js, Express, and MongoDB.

## 🎯 Features

- ✅ Add new businesses with name, category, phone, and address
- 📋 View all businesses in a clean card layout
- 🗑️ Delete businesses
- 💾 Data persistence with MongoDB
- 🎨 Clean and responsive UI

## 🛠️ Technologies Used

### Frontend
- React 19
- Vite (build tool)
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose (ODM)
- CORS
- Body Parser

## 📋 Prerequisites

Before running this application, make sure you have:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** installed and running locally
   - [Download MongoDB Community Edition](https://www.mongodb.com/try/download/community)
   - Start MongoDB service on your machine

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start MongoDB

Make sure MongoDB is running on your local machine:

**Windows:**
```bash
# MongoDB should be running as a service, or start it manually:
mongod
```

**Mac/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
# OR
sudo service mongod start
```

### 3. Start the Backend Server

Open a terminal and run:

```bash
npm run server
```

The server will start on `http://localhost:5000`

You should see:
```
🚀 Server is running on http://localhost:5000
✅ Connected to MongoDB
```

### 4. Start the Frontend Development Server

Open a **new terminal** (keep the server running) and run:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### 5. Open the Application

Open your browser and navigate to: `http://localhost:5173`

## 📖 Usage

1. **Add a Business**: Fill out the form with business details and click "Add Business"
2. **View Businesses**: All businesses are displayed in cards below the form
3. **Delete a Business**: Click the "Delete" button on any business card

## 🗄️ Database Structure

**Database Name:** `businessDirectory`

**Collection:** `businesses`

**Schema:**
```javascript
{
  name: String (required),
  category: String (required),
  phone: String (required),
  address: String (required),
  createdAt: Date (auto-generated)
}
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/businesses` | Get all businesses |
| GET | `/api/businesses/:id` | Get single business |
| POST | `/api/businesses` | Create new business |
| PUT | `/api/businesses/:id` | Update business |
| DELETE | `/api/businesses/:id` | Delete business |

## 📁 Project Structure

```
business-dir/
├── public/
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles
│   └── main.jsx         # React entry point
├── server.js            # Express backend server
├── package.json         # Dependencies
└── README.md            # This file
```

## 🎓 Exercise Objectives Met

✅ Full-stack web application  
✅ Client-side (React) and server-side (Node.js/Express) technologies  
✅ Database operations: INSERT (POST), FETCH (GET), DELETE  
✅ MongoDB integration  
✅ RESTful API design  
✅ Modern JavaScript (ES6+)  

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is installed and running
- Check if MongoDB is running on port 27017 (default)
- Try: `mongosh` to test MongoDB connection

### Port Already in Use
- Frontend: Change port in `vite.config.js`
- Backend: Change PORT value in `server.js`

### CORS Errors
- Make sure both servers are running
- Check that backend server has CORS enabled (already configured)

## 📝 Future Enhancements

- Search and filter businesses
- Edit/Update business information
- Business categories with icons
- User authentication
- Image uploads
- Rating system

## 🚀 Deployment

Ready to deploy your application? Check out our comprehensive [Deployment Guide](./DEPLOYMENT.md) for step-by-step instructions on deploying to Railway, Render, or other platforms.

### Quick Deploy to Railway (Recommended)

1. **Set up MongoDB Atlas** (free cloud database)
2. **Connect your GitHub repo** to Railway
3. **Add environment variables** and deploy
4. **Your app is live!** 🎉

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.
