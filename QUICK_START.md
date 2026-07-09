# Quick Start Guide

Get the Teletalk Payment Service running in minutes!

## 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/itzMahin06/TeletalkPaymentService.git
cd TeletalkPaymentService

# Install dependencies
npm install
```

## 2. Set Up Firebase (5 minutes)

Follow the detailed guide: **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)**

Quick summary:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable: Authentication (Email/Password), Firestore, Storage
4. Get your credentials and add to `.env.local`
5. Set Firestore and Storage security rules
6. Done! ✅

## 3. Configure Environment Variables

Create `.env.local`:

```bash
cp .env.example .env.local
```

Add your Firebase credentials to `.env.local`

## 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 5. Test It Out

### Regular User Flow:
1. ➡️ Go to [/register](http://localhost:3000/register)
2. ➡️ Create an account with any email
3. ➡️ View dashboard at [/dashboard](http://localhost:3000/dashboard)
4. ➡️ Create order at [/orders/create](http://localhost:3000/orders/create)
5. ➡️ Upload PDF file
6. ➡️ Manage profile at [/profile](http://localhost:3000/profile)

### Admin Flow:
1. ➡️ Register with: `info.itzmahin@gmail.com`
2. ➡️ Set role to "admin" in Firestore (see FIREBASE_SETUP.md)
3. ➡️ Visit [/admin](http://localhost:3000/admin)
4. ➡️ View stats, manage users, and orders

## Project URLs

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Landing page |
| Register | `/register` | Create new account |
| Login | `/login` | Login to account |
| Dashboard | `/dashboard` | View your orders |
| Create Order | `/orders/create` | Create new order |
| Profile | `/profile` | Edit profile |
| Admin Panel | `/admin` | Admin only |

## Features

✅ User Registration & Login  
✅ Order Management  
✅ PDF Upload & Download  
✅ Admin Dashboard  
✅ User Management  
✅ Real-time Updates  
✅ Responsive Design  

## Firebase Configuration

### Required Collections
- `users` - User profiles and roles
- `orders` - Order details and status

### Firestore Rules Applied
- Users can only access their own data
- Admins can access all data
- Orders are protected by user ID

### Storage Rules Applied
- Users can upload to `orders/{userId}/*`
- Users can only download their own files

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add Firebase environment variables in Vercel project settings.

### Deploy to Other Platforms

1. Build the project: `npm run build`
2. Start with: `npm start`
3. Set environment variables in your hosting platform
4. Deploy!

## Database Schema

### users Collection
```javascript
{
  name: string,           // Full name
  email: string,          // Email address
  phone: string,          // Phone number
  role: 'user' | 'admin', // User role
  createdAt: timestamp,   // Creation date
  updatedAt: timestamp,   // Last update
  profileImage: string    // (optional) Profile picture URL
}
```

### orders Collection
```javascript
{
  userId: string,                    // Owner's UID
  orderNumber: string,               // Order ID
  description: string,               // Order details
  amount: number,                    // Order amount
  status: 'pending' | 'confirmed' | 'completed' | 'deleted',
  pdfUrl: string,                    // (optional) Storage path
  pdfName: string,                   // (optional) File name
  createdAt: timestamp,              // Creation date
  updatedAt: timestamp               // Last update
}
```

## Admin Email

Default admin email: `info.itzmahin@gmail.com`

To set up admin:
1. Register with this email
2. Go to Firestore → users collection
3. Find your user document
4. Change `role` from "user" to "admin"
5. Refresh the app

## Common Issues & Solutions

### "Firebase is not configured"
→ Check `.env.local` has all Firebase credentials

### "Permission denied" error
→ Check Firestore Security Rules in Firebase Console

### File upload fails
→ Verify Storage Rules and file is PDF format (max 10MB)

### Admin panel shows "Not authorized"
→ Verify role is set to "admin" in Firestore users collection

## Need Help?

1. **Firebase Setup**: See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
2. **Full Documentation**: See [README.md](./README.md)
3. **Issues**: Check browser console for error messages
4. **Contact**: info.itzmahin@gmail.com

## Next Steps

- ✅ Complete Firebase setup
- ✅ Run development server
- ✅ Test user registration & login
- ✅ Create test orders
- ✅ Upload test PDF
- ✅ Test admin panel
- ✅ Deploy to production

## File Structure

```
├── app/
│   ├── page.tsx          # Home page
│   ├── register/         # Registration
│   ├── login/            # Login
│   ├── dashboard/        # User dashboard
│   ├── profile/          # User profile
│   ├── admin/            # Admin panel
│   ├── orders/create/    # Create order
│   └── layout.tsx        # Root layout
├── components/
│   ├── Header.tsx        # Navigation
│   ├── OrderList.tsx     # Order table
│   └── UserList.tsx      # User table
├── lib/
│   ├── firebase.ts       # Firebase config
│   └── auth-context.tsx  # Auth provider
├── .env.local            # Your secrets (don't commit!)
└── README.md             # Full documentation
```

---

**Ready to build? Start with Firebase setup → [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)**
