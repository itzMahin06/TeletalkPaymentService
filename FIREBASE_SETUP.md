# Firebase Setup Guide

This guide will walk you through setting up Firebase for the Teletalk Payment Service application.

## Step 1: Create a Firebase Project

1. Visit [Firebase Console](https://console.firebase.google.com)
2. Click **"Create a project"** or **"Add project"**
3. Enter your project name: `Teletalk Payment Service` (or your preferred name)
4. Follow the prompts to create the project
5. Wait for the project to be created (usually takes a minute)

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** in the left sidebar
2. Click the **"Get Started"** button
3. Click on **"Email/Password"** provider
4. Toggle **"Enable"** to ON
5. Click **"Save"**

Your authentication provider is now ready!

## Step 3: Create Firestore Database

1. In Firebase Console, go to **Firestore Database** in the left sidebar
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select your preferred location (closest to your users)
5. Click **"Create"**

Firestore database is now created!

## Step 4: Enable Storage

1. In Firebase Console, go to **Storage** in the left sidebar
2. Click **"Get Started"**
3. Click **"Next"** (default location is fine)
4. Click **"Done"**

Storage is now enabled!

## Step 5: Get Firebase Credentials

1. In Firebase Console, click the **⚙️ Settings icon** in the top-left corner
2. Select **"Project Settings"**
3. Scroll down to **"Your apps"** section
4. If you don't see a web app, click **"</>Web"** icon to add one
5. Enter your app nickname (e.g., "Teletalk App")
6. Check **"Also set up Firebase Hosting"** (optional)
7. Click **"Register app"**
8. Copy the Firebase configuration object

Example configuration:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

## Step 6: Configure Environment Variables

1. In your project root, open or create `.env.local`
2. Add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123...
```

3. Save the file

## Step 7: Set Up Firestore Security Rules

1. In Firebase Console, go to **Firestore Database**
2. Click the **"Rules"** tab at the top
3. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read/write their own data
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
      allow update: if request.auth.uid == uid;
      allow delete: if false;
    }
    
    // Allow users to manage their own orders
    match /orders/{document=**} {
      allow read: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
      allow update: if request.auth.uid == resource.data.userId;
      allow delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

4. Click **"Publish"** to save the rules

**Important**: These rules ensure:
- Users can only read/write their own profile
- Users can only access their own orders
- No one can delete user profiles from client

## Step 8: Set Up Storage Security Rules

1. In Firebase Console, go to **Storage**
2. Click the **"Rules"** tab
3. Replace the rules with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow users to upload/download their own files
    match /orders/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

4. Click **"Publish"** to save the rules

## Step 9: Set Up Admin Account

To make an email address an admin:

1. Register an account with email: `info.itzmahin@gmail.com`
2. Go to **Firestore Database** in Firebase Console
3. Click **"collections"**
4. Click on **"users"** collection
5. Find the document with ID matching the user's UID
6. Click on the document to open it
7. Change the `role` field from `"user"` to `"admin"`
8. Click **"Update"**

The user is now an admin! They can access `/admin` panel.

## Step 10: Create Initial Firestore Collections

The app will automatically create collections when users register. However, you can pre-create them:

1. In Firestore Database, click **"Start collection"**
2. Create collection named: `users`
3. Add any document (optional) - it can be auto-deleted
4. Click **"Start collection"** again
5. Create collection named: `orders`

## Step 11: Test the Setup

1. In your terminal, run:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Try to:
   - Register a new account at `/register`
   - Login at `/login`
   - View dashboard at `/dashboard`
   - Create an order at `/orders/create`
   - Upload a PDF file

4. If you set up admin, login with `info.itzmahin@gmail.com` and visit `/admin` to access the admin panel

## Troubleshooting

### Firebase Connection Errors

**Error**: "Firebase: Error (auth/invalid-api-key)"
- Solution: Check if your API key is correct in `.env.local`
- Make sure all Firebase credentials are properly set

**Error**: "Permission denied" when accessing Firestore
- Solution: Check your Firestore Security Rules
- Make sure you're logged in with valid credentials
- Verify the rule matches your user ID

**Error**: "Storage bucket not found"
- Solution: Ensure Storage is enabled in Firebase
- Check if the bucket name is correct in `.env.local`

### Development Issues

**Issue**: Changes not reflecting
- Solution: 
  1. Check if dev server is running (`npm run dev`)
  2. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
  3. Clear browser cache

**Issue**: File upload not working
- Solution:
  1. Verify Storage Security Rules
  2. Check file size (max 10MB)
  3. Ensure PDF format
  4. Check browser console for errors

### Admin Access Issues

**Issue**: Admin panel shows "Not authorized"
- Solution:
  1. Verify user role is set to "admin" in Firestore
  2. Clear browser cookies and re-login
  3. Check if correct email is being used

## Environment Variables Checklist

Make sure all variables are set in `.env.local`:

- ✅ `NEXT_PUBLIC_FIREBASE_API_KEY`
- ✅ `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- ✅ `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- ✅ `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- ✅ `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- ✅ `NEXT_PUBLIC_FIREBASE_APP_ID`

## Security Best Practices

1. **Never share API keys** - Keep `.env.local` private
2. **Use Security Rules** - Don't leave databases in test mode
3. **Enable authentication** - Always require users to login
4. **Validate data** - Server should validate all client requests
5. **Limit file sizes** - Prevent abuse with size limits
6. **Regular backups** - Export important data regularly

## Next Steps

1. Run the development server: `npm run dev`
2. Test all features thoroughly
3. Deploy to production when ready
4. Set up custom domain (optional)
5. Enable additional features as needed

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Firebase Storage Rules](https://firebase.google.com/docs/storage/security)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

## Support

For issues or questions:
1. Check [Firebase Documentation](https://firebase.google.com/docs)
2. Review [Firestore Security Rules Guide](https://firebase.google.com/docs/firestore/security/start)
3. Check browser console for error messages
4. Contact support at info.itzmahin@gmail.com
