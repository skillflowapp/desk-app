# SKILLFLOW Electron Frontend - Quick Start Guide

## What's Been Created

Your SKILLFLOW Electron desktop application is now ready! Here's what has been implemented:

### ✅ Pages Created

1. **Landing Page** (`src/pages/landing.js`)
   - Welcome message with SKILLFLOW branding
   - Feature grid showing key benefits
   - "Get Started" button → Routes to Registration
   - "Learn More" button
   - Professional footer

2. **Registration Page** (`src/pages/registration.js`)
   - Full Name field
   - Email field with validation
   - Password field with real-time strength meter
   - Confirm Password field
   - Role selection dropdown
   - Terms & Conditions checkbox
   - Form validation with error messages
   - API integration with backend
   - Success/error message display

### ✅ Features Implemented

- **Real-time Form Validation**
  - Name: minimum 3 characters
  - Email: valid email format
  - Password: minimum 8 characters
  - Passwords must match

- **Password Strength Meter**
  - Weak (red): < 2 requirements met
  - Medium (yellow): 2-3 requirements met
  - Strong (green): 4+ requirements met
  - Requirements: length, uppercase, lowercase, numbers, special chars

- **API Client** (`src/api/client.js`)
  - Handles all backend communication
  - Automatic token management
  - Error handling
  - Ready for all auth endpoints

- **Styling**
  - Modern gradient design (purple theme)
  - Responsive layout
  - Smooth animations
  - Professional UI

## Getting Started

### 1. Start the Laravel Backend

```bash
cd /home/anonynoman/Desktop/skillflow
php artisan serve
```

The backend should be running on `http://localhost:8000`

### 2. Start the Electron App

In a new terminal:

```bash
cd /home/anonynoman/Desktop/skillflow-electron
npm install  # If you haven't already
npm start
```

The app will open with the landing page displayed.

### 3. Test the Flow

1. **Landing Page**
   - You should see the SKILLFLOW welcome message
   - Features grid with 4 items
   - "Get Started" and "Learn More" buttons

2. **Navigate to Registration**
   - Click "Get Started" button
   - Registration form should appear

3. **Test Registration**
   - Fill in the form fields:
     - Name: John Doe
     - Email: test@example.com
     - Password: MyStrongPass123!
     - Confirm Password: MyStrongPass123!
     - Role: Student
     - Check "I agree to terms"
   - Watch the password strength meter change
   - Click "Create Account"
   - Should see success message and redirect to landing page

4. **Test Validation**
   - Try submitting with invalid data
   - Watch error messages appear in real-time
   - Errors should prevent submission

## Project Files Overview

```
skillflow-electron/
├── public/
│   └── index.html                 # Main entry point
│
├── src/
│   ├── main.js                    # Electron main process
│   ├── preload.js                 # Security bridge
│   │
│   ├── api/
│   │   └── client.js              # API communication
│   │
│   ├── js/
│   │   └── app.js                 # App initialization
│   │
│   ├── pages/
│   │   ├── landing.js             # Landing page component
│   │   └── registration.js        # Registration page component
│   │
│   └── styles/
│       ├── global.css             # Theme & global styles
│       ├── landing.css            # Landing page styles
│       └── registration.css       # Registration page styles
│
├── .env                           # Environment variables
├── package.json                   # Dependencies
└── README.md                      # Full documentation
```

## Customization

### Change Colors

Edit `src/styles/global.css` and update these CSS variables:

```css
:root {
  --primary-color: #667eea;         /* Main purple */
  --secondary-color: #764ba2;       /* Dark purple */
  --success-color: #10b981;         /* Green */
  --danger-color: #f5576c;          /* Red */
  --warning-color: #f59e0b;         /* Orange */
}
```

### Change API URL

Edit `.env`:
```
API_URL=http://localhost:8000/api
```

### Modify Form Fields

In `src/pages/registration.js`, update the `render()` method to add/remove form fields.

## Troubleshooting

### App won't start
```bash
npm install
npm start
```

### Backend not connecting
- Ensure Laravel backend is running
- Check API_URL in `.env`
- Open DevTools (F12) and check Network tab

### Form won't submit
- Check DevTools Console for errors
- Verify backend is accepting requests
- Check CORS configuration in Laravel

## Next Steps

The next features to implement:

1. **Email OTP Verification Page**
   - Show OTP input field
   - Implement timer for resend
   - Verify OTP with backend

2. **Login Page**
   - Email/password login
   - Remember me option
   - Forgot password link

3. **Dashboard/Home Page**
   - User profile display
   - Course listings
   - User menu with logout

4. **Additional Pages**
   - Forgot password flow
   - Profile settings
   - Course pages
   - User dashboard

## API Endpoints Used

### Current Flow
- `POST /api/auth/register` - Creates new account

### Available for Future Use
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email-otp` - Verify email
- `POST /api/auth/logout` - User logout
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile

## Development Tips

1. **View Console Logs**
   - In dev mode, press F12 to open DevTools
   - Check Console tab for JavaScript errors
   - Check Network tab for API requests

2. **Hot Reload**
   - Edit CSS files and refresh (Ctrl+R) to see changes
   - Edit JS files and restart the app

3. **Debugging**
   - Use browser DevTools for debugging
   - Check Network tab for failed requests
   - Look at Laravel logs for backend errors

## Support Resources

- **Frontend Issues**: Check browser console (F12)
- **API Issues**: Check Laravel logs in `storage/logs/`
- **Styling Issues**: Check CSS files for typos
- **Build Issues**: Run `npm install` again

---

**Happy coding! Your SKILLFLOW frontend is ready to go! 🚀**
