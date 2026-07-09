# Teletalk Payment Service

A complete payment and order management system with user registration, login, admin dashboard, and PDF file upload functionality.

## Features

- ✅ User Registration & Login (Firebase Auth)
- ✅ User Dashboard with Order Management
- ✅ PDF File Upload & Download (Firebase Storage)
- ✅ Admin Panel (Protected - info.itzmahin@gmail.com)
- ✅ User Profile Management
- ✅ Order Status Tracking (Pending, Confirmed, Completed, Deleted)
- ✅ User & Order Management by Admin
- ✅ Real-time Data Updates with Firestore
- ✅ Responsive Design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ installed
- Firebase Project created at [https://firebase.google.com](https://firebase.google.com)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/itzMahin06/TeletalkPaymentService.git
cd TeletalkPaymentService
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore Database
5. Enable Storage

### 4. Get Firebase Credentials

1. Go to Project Settings > General
2. Scroll to "Your apps" section
3. Click on the web app
4. Copy the Firebase configuration

### 5. Set Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then update `.env.local` with your Firebase credentials:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 6. Setup Firestore Rules

Add these Firestore Security Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read/write their own data
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
      allow update: if request.auth.uid == uid;
      allow delete: if false;
    }
    
    // Orders collection - users can read/write their own orders
    match /orders/{document=**} {
      allow read: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
      allow update: if request.auth.uid == resource.data.userId;
      allow delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

### 7. Setup Storage Rules

Add these Storage Security Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /orders/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

### 8. Set Admin Role

To make someone an admin:

1. Go to Firestore Console
2. Go to `users` collection
3. Find the user document (use their UID as document ID)
4. Change `role` field from "user" to "admin"

For the demo admin email (info.itzmahin@gmail.com):
- Register an account with this email
- Update the role to "admin" in Firestore

### 9. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### User Flow

1. **Register**: Create a new account at `/register`
2. **Login**: Log in at `/login`
3. **Dashboard**: View all your orders at `/dashboard`
4. **Create Order**: Create a new order with optional PDF upload at `/orders/create`
5. **Profile**: Manage your profile at `/profile`

### Admin Flow

1. **Login**: Log in with admin email (info.itzmahin@gmail.com)
2. **Admin Panel**: Access at `/admin`
3. **Dashboard Stats**: View overview statistics
4. **Manage Orders**: View all orders, change status, delete orders
5. **Manage Users**: View all users, change roles, delete users

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with auth provider
│   ├── page.tsx            # Home page
│   ├── register/page.tsx   # Registration page
│   ├── login/page.tsx      # Login page
│   ├── dashboard/page.tsx  # User dashboard
│   ├── profile/page.tsx    # User profile
│   ├── admin/page.tsx      # Admin panel
│   ├── orders/
│   │   └── create/page.tsx # Create order page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── OrderList.tsx       # Order table component
│   └── UserList.tsx        # User table component
├── lib/
│   ├── firebase.ts         # Firebase configuration
│   └── auth-context.tsx    # Auth context provider
├── public/                 # Static files
├── .env.example            # Environment variables template
├── package.json            # Dependencies
└── README.md               # This file
```

## Features Detail

### Authentication
- Secure email/password registration
- Firebase Authentication
- Persistent session management
- Protected routes

### Dashboard
- View all user orders
- Real-time order status updates
- Create new orders
- Download PDF documents
- Filter and sort orders

### Admin Panel
- Dashboard statistics
- Manage all users (delete, change role)
- Manage all orders (change status, delete)
- Real-time data updates
- Role-based access control

### File Upload
- PDF file upload to Firebase Storage
- Secure storage with Firebase Security Rules
- Download uploaded files
- Maximum 10MB file size
- PDF format validation

### Profile Management
- View and edit user information
- Display member since date
- Secure data updates

## Security

- Firebase Authentication for user security
- Firestore Security Rules for data protection
- Storage Security Rules for file protection
- Role-based access control (RBAC)
- Environment variables for sensitive data
- No sensitive data in client-side code

## Troubleshooting

### Firebase Connection Issues
- Verify Firebase credentials in `.env.local`
- Check if Firebase project is active
- Ensure Firestore database is created

### Authentication Errors
- Clear browser cache and cookies
- Check if user email exists
- Verify password requirements (min 6 characters)

### File Upload Issues
- Verify file is PDF format
- Check file size (max 10MB)
- Ensure Storage bucket is created
- Check Storage Security Rules

### Admin Panel Access
- Verify user role is set to "admin" in Firestore
- Check user email for admin access (info.itzmahin@gmail.com)
- Clear cache and re-login

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Add Firebase environment variables in Vercel project settings.

## Database Schema

### users Collection
```javascript
{
  name: string,
  email: string,
  phone: string,
  role: 'user' | 'admin',
  createdAt: timestamp,
  updatedAt: timestamp,
  profileImage: string (optional)
}
```

### orders Collection
```javascript
{
  userId: string,
  orderNumber: string,
  description: string,
  amount: number,
  status: 'pending' | 'confirmed' | 'completed' | 'deleted',
  pdfUrl: string (optional),
  pdfName: string (optional),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## API Routes

The app uses Firestore for data storage. No custom API routes are needed.

## Contributing

Feel free to fork and submit pull requests for any improvements.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please contact: info.itzmahin@gmail.com

## Future Enhancements

- [ ] Email notifications
- [ ] Order invoice generation
- [ ] Advanced filtering and search
- [ ] Payment integration
- [ ] Two-factor authentication
- [ ] File compression before upload
- [ ] Activity logs
- [ ] Email verification
- [ ] Password reset functionality
