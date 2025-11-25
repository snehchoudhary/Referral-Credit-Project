## Features
- User registration & login with JWT authentication  
- Protected dashboard routes  
- Responsive, modular, 3D-style UI components  
- Secure file upload, view, and deletion  

## Setup
git clone https://github.com/your-username/filesure.git
cd filesure
npm install
npm start

##env
PORT=5000
MONGO_URI=mongodb+srv://snehachoudhary4921_db_user:Sneh%404921@cluster0.etfl97b.mongodb.net/?appName=Cluster0
JWT_SECRET=b59f32852fdbb7f1ba8b8b0949efc473
FRONTEND_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000/api

##API Endpoints
| Endpoint       | Method | Protected |
| -------------- | ------ | --------- |
| /api/register  | POST   | No        |
| /api/login     | POST   | No        |
| /api/files     | GET    | Yes       |
| /api/files     | POST   | Yes       |
| /api/files/:id | DELETE | Yes       |

##Architecture
Frontend: React + React Router + Zustand
Routing: Public (/login, /register, /) and Protected (/dashboard)
Components: Modular & reusable (Button, ProtectedRoute)
Responsive Design: Flexbox + 3D-gradient UI

##Business Logic
Users must login to access protected routes
JWT token stored in state/local storage
Users can upload, view, and delete files securely

