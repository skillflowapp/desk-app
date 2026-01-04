# SKILLFLOW Electron Frontend

A desktop application built with Electron for the SKILLFLOW learning platform.

## Features

- 🎨 Modern, responsive UI with custom CSS styling
- 📱 Landing page with welcome message and features grid
- 📝 Registration form with real-time password strength indicator
- 🔒 Secure communication with backend API using context isolation
- 💾 Local storage for user authentication tokens
- ⚡ Fast and lightweight desktop application

## Project Structure

```
skillflow-electron/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── main.js             # Electron main process
│   ├── preload.js          # Security preload script
│   ├── api/
│   │   └── client.js       # API client for backend communication
│   ├── js/
│   │   └── app.js          # Main application logic
│   ├── pages/
│   │   ├── landing.js      # Landing page component
│   │   └── registration.js # Registration page component
│   ├── styles/
│   │   ├── global.css      # Global styles and theme
│   │   ├── landing.css     # Landing page styles
│   │   └── registration.css # Registration page styles
│   └── assets/             # Images and icons (placeholder)
├── .env                    # Environment variables
├── .env.example            # Example environment file
├── package.json            # Project dependencies
└── README.md              # This file
```

## Installation

1. **Clone or navigate to the project:**
   ```bash
   cd skillflow-electron
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update `API_URL` if your backend is running on a different port
   ```env
   API_URL=http://localhost:8000/api
   NODE_ENV=development
   ```

## Running the Application

### Development Mode

```bash
npm run dev
```

This will:
- Start the Electron application
- Open DevTools for debugging
- Allow you to see console logs and network requests

### Development Mode (Compact)

```bash
npm start
```

This runs in development mode without the `--dev` flag, starting a standard Electron window.

## Features Implemented

### Landing Page
- ✅ Welcome message with SKILLFLOW branding
- ✅ Feature grid highlighting key benefits
- ✅ "Get Started" button redirecting to registration
- ✅ "Learn More" button with placeholder functionality
- ✅ Footer with user count

### Registration Page
- ✅ Full-name input field
- ✅ Email input field with validation
- ✅ Password input with strength meter
  - Shows password strength (Weak, Medium, Strong)
  - Real-time feedback on password requirements
- ✅ Confirm password field
- ✅ Role selection (Student, Instructor, Professional)
- ✅ Terms and conditions checkbox
- ✅ Form validation with error messages
- ✅ API integration with backend
- ✅ Loading state during submission
- ✅ Success/error message display
- ✅ Back button to return to landing page
- ✅ "Sign In" link for existing users

### API Integration
- ✅ Secure API client with token management
- ✅ Authentication endpoints:
  - Register: `POST /auth/register`
  - Login: `POST /auth/login`
  - Verify Email OTP: `POST /auth/verify-email-otp`
  - Resend OTP: `POST /auth/resend-otp`
  - Forgot Password: `POST /auth/forgot-password`
  - Reset Password: `POST /auth/reset-password`
- ✅ User profile endpoints
- ✅ Automatic token management
- ✅ Error handling and user feedback

## API Endpoints Used

The app communicates with the following backend endpoints:

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify-email-otp` - Verify email with OTP
- `POST /api/auth/resend-otp` - Request new OTP
- `POST /api/auth/forgot-password` - Initiate password reset
- `POST /api/auth/reset-password` - Complete password reset

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## Styling

### Color Scheme
- **Primary Gradient**: #667eea → #764ba2
- **Success**: #10b981
- **Error**: #f5576c
- **Warning**: #f59e0b
- **Light Background**: #f9fafb
- **Dark Background**: #1f2937

### Components
All components use the global CSS framework with:
- Consistent spacing and sizing
- Smooth transitions and animations
- Responsive design (mobile-first)
- Accessibility considerations

## Navigation Flow

```
Landing Page
    ↓
    └─→ [Get Started Button] ──→ Registration Page
              ↓                         ↓
        [Learn More Button]      [Back Button] ──→ Landing Page
        (Placeholder)            [Sign In Link] → (Future)
```

## Security Features

- ✅ Context isolation (Electron)
- ✅ No node integration
- ✅ Preload script for secure IPC
- ✅ Bearer token authentication
- ✅ Secure localStorage for tokens
- ✅ HTTPS ready (production)

## Building for Distribution

```bash
npm run build
```

This will create packaged applications for your platform in the `dist` folder.

## Troubleshooting

### Backend Connection Issues
- Ensure Laravel backend is running on `http://localhost:8000`
- Check `.env` file for correct API_URL
- Open DevTools (F12 in development mode) to see network requests

### Form Submission Failing
- Check DevTools Network tab for API responses
- Verify backend is accepting requests from the desktop app
- Check CORS configuration in Laravel (if needed)

### Styling Not Loading
- Ensure all CSS files are in the correct path
- Check browser console for 404 errors
- Verify file paths in `index.html`

## Next Steps

1. **Implement Email Verification Page**
   - Create OTP verification UI
   - Add countdown timer for OTP resend
   - Handle verification flow

2. **Implement Login Page**
   - Add email and password inputs
   - Remember me functionality
   - Forgot password link

3. **Implement Dashboard**
   - User profile display
   - Course enrollment
   - Progress tracking

4. **Add More Features**
   - Settings page
   - Course listings
   - Profile management
   - Logout functionality

## Environment Variables

Create a `.env` file with:
```
API_URL=http://localhost:8000/api
NODE_ENV=development
```

## Support

For issues or questions, contact the development team or check the main SKILLFLOW repository.

## License

MIT License - SKILLFLOW
