# BMI Calculator

A full-stack web application for calculating Body Mass Index (BMI) with user authentication, profile management, and BMI history tracking.

## 🚀 Features

- **User Authentication**: Secure signup and login functionality
- **BMI Calculation**: Calculate BMI based on height and weight
- **User Profile**: View and manage user profile information
- **BMI History**: Track and view previous BMI calculations
- **Responsive Design**: Works on desktop and mobile devices
- **RESTful API**: Backend API with JWT authentication

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/BMI-Calculator.git
   cd BMI-Calculator
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   cp .env.example .env
   # Edit .env file with your MongoDB connection string and JWT secret
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

## 🚀 Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   npm run dev
   ```
   The backend will run on http://localhost:8500

2. **Start the Frontend**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on http://localhost:3000

## 🧪 Testing the Application

1. **Health Check**: Visit http://localhost:8500/health to verify the backend is running
2. **Frontend**: Open http://localhost:3000 in your browser
3. **Create Account**: Sign up with a new account
4. **Login**: Use your credentials to log in
5. **Calculate BMI**: Enter height (in feet) and weight (in kg) to calculate BMI
6. **View History**: Check your BMI calculation history in the profile section

## 📡 API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/login` - User login

### User Management
- `GET /api/profile` - Get user profile (requires authentication)
- `PUT /api/profile` - Update user profile (requires authentication)

### BMI Operations
- `POST /api/bmicalculator` - Calculate BMI (requires authentication)
- `GET /api/bmihistory` - Get BMI calculation history (requires authentication)

## 📁 Project Structure

```
BMI-Calculator/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── middleware/
│   │   │   └── Auth.middleware.js
│   │   ├── model/
│   │   │   ├── Bmi.model.js
│   │   │   └── UserModel.js
│   │   ├── Routes/
│   │   │   ├── CalculateBmi.rout.js
│   │   │   ├── GetHistory.rout.js
│   │   │   ├── Login.rout.js
│   │   │   ├── Profile.rout.js
│   │   │   └── Signup.rout.js
│   │   └── index.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── compo.css
│   │   ├── Routes/
│   │   │   ├── Allrouts.jsx
│   │   │   ├── Calculator.jsx
│   │   │   ├── Homepage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   └── pages.css
│   │   ├── App.js
│   │   └── ...
│   └── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- **Utkarsh Vats** - *Initial work* - [utkarsh12377](https://github.com/utkarsh12377)

## 🙏 Acknowledgments

- BMI calculation formula reference
- React and Node.js communities
- All contributors
