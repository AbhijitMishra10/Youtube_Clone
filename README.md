# 🎬 YouTube Clone (MERN Stack)

A full-stack YouTube clone built with **MongoDB, Express, React, and Node.js**.  
Features include user authentication, video upload, channels, comments, likes/dislikes, and subscriptions.

---

## 🚀 Features
- **User Authentication**
  - Register/Login with JWT authentication
  - Basic Google Form demo login
- **Home Page**
  - Header with search bar
  - Sidebar with categories
  - Video grid with title, thumbnail, channel name, and views
- **Channel Page**
  - Create your own channel
  - Upload, edit, and delete videos
  - Subscribe/unsubscribe
- **Video Page**
  - Play videos with HTML5 player
  - Like/Dislike buttons
  - Comments section (add/edit/delete)
- **Search & Filter**
  - Search videos by title
  - Filter by category

---

## 🛠️ Tech Stack
- **Frontend:** React, React Router, Axios, Context API
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Authentication:** JWT (JSON Web Tokens)
- **Styling:** Custom CSS (can be swapped with Tailwind/Bootstrap)

---

## 📂 Project Structure
Youtube_Clone/
│
├── Backend/
│ ├── models/ # Mongoose models (User, Channel, Video, Comment)
│ ├── routes/ # Express routes (auth, channels, videos, comments)
│ ├── middleware/ # Authentication middleware
│ ├── server.js # Entry point for Express
│ ├── seed.js # Seeder script for sample data
│ └── .env # MongoDB URI, JWT secret
│
├── Frontend/
│ ├── src/
│ │ ├── components/ # React components (Header, Sidebar, etc.)
│ │ ├── pages/ # Page components (Home, ChannelPage, VideoPage, etc.)
│ │ ├── context/ # AuthContext for global state
│ │ ├── App.jsx
│ │ └── index.jsx
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ⚙️ Installation & Setup

### 1. Clone the repo
```bash
git clone https://github.com/your-username/youtube-clone.git
cd youtube-clone
2. Backend Setup
bash
Copy code
cd Backend
npm install
Create a .env file inside Backend/:

env
Copy code
MONGO_URL=your_mongodb_atlas_url
JWT_SECRET=your_jwt_secret
PORT=5050
Seed the database (optional, to add sample users, channels, and videos):

bash
Copy code
node seed.js
Run the backend:

bash
Copy code
npm start
3. Frontend Setup
bash
Copy code
cd ../Frontend
npm install
npm run dev
The frontend will run on http://localhost:5173 (Vite default).

🔑 Sample User
If you use the seed.js file, you’ll get:

json
Copy code
{
  "username": "JohnDoe",
  "email": "john@example.com",
  "password": "hashedpassword1"
}