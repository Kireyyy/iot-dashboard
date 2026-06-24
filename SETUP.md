# IoT Dashboard - Setup & Configuration Guide

Welcome to your IoT Dashboard! This is a complete real-time monitoring system with authentication, live data visualization, and historical data logging.

## 🎨 Features

✅ **User Authentication** - Login/Signup with Firebase  
✅ **Real-time Monitoring** - Live sensor data with auto-refresh  
✅ **Interactive Charts** - Temperature trends visualization  
✅ **Data Logging** - Complete historical data with filtering & sorting  
✅ **Black & Orange Theme** - Modern, professional UI design  
✅ **Responsive Design** - Works on web, iOS, and Android  

---

## 🚀 Quick Start

### 1. **Clone & Install Dependencies**
```bash
cd iot-dashboard
npm install
```

### 2. **Configure Firebase**

The `.env.local` file is already populated with your Firebase credentials from the existing project. If you need to update them:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. **Start Backend Server**
```bash
cd ../esp32-backend
npm install
node server.js
# Server should run on http://localhost:3000
```

### 4. **Run the Dashboard**

**For Web:**
```bash
npm run web
# Opens at http://localhost:19006 (or similar)
```

**For Android:**
```bash
npm run android
```

**For iOS:**
```bash
npm run ios
```

---

## 📱 App Structure

### Pages

#### 🔐 **Login Page** (`app/login.tsx`)
- Beautiful authentication interface
- Support for login and signup
- Demo credentials: `test@example.com` / `test123`
- Black background with orange accents

#### 📊 **Monitoring Page** (`app/(tabs)/index.tsx`)
- Real-time sensor data cards
- Temperature, Humidity, CO2 levels
- Live temperature trend chart
- Auto-refresh every 5 seconds
- Logout functionality

#### 📋 **Data Logs Page** (`app/(tabs)/explore.tsx`)
- Browse complete sensor history
- Search by record ID
- Filter by data type (temperature, humidity, gas)
- Sort by newest, oldest, or highest temperature
- Statistical summary (avg, max values)

---

## 🎯 Demo Credentials

```
Email: test@example.com
Password: test123
```

These are demo credentials. Create your own account through the signup form.

---

## 🔧 Configuration

### Backend API URL

Edit `.env.local`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

For production, change to your deployed backend URL.

### Firebase Settings

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `tubes-telemetri-dan-mc`
3. Go to **Authentication > Sign-in method**
4. Enable **Email/Password** authentication
5. Go to **Firestore Database**
6. Create database in test mode or configure security rules
7. Allow read/write access as needed

### Backend Configuration

The backend (`server.js`) expects:
- MQTT Broker: `mqtt://broker.hivemq.com`
- Topic: `esp32/sensor/ruangan1`
- Firebase credentials in `serviceAccountKey.json`
- Data auto-cleanup every 1 minute

---

## 📊 API Endpoints

All endpoints are accessed through the backend API:

### Get Latest Sensors
```
GET /api/sensors
Response: { status: 'success', data: [...] }
```

### Get Aggregated Data
```
GET /api/sensors/aggregated?period=hour|day|week
Response: { status: 'success', data: [...] }
```

---

## 🎨 Color Theme

The app uses a beautiful **Black & Orange** color scheme:

- **Primary (Black):** `#0F0F0F` / `#1A1A1A`
- **Secondary (Orange):** `#FF8C00`
- **Card Background:** `#2A2A2A`
- **Text:** `#FFFFFF`
- **Accent Colors:**
  - Success: `#4CAF50`
  - Warning: `#FFC107`
  - Error: `#FF5252`

---

## 📁 Project Structure

```
iot-dashboard/
├── app/
│   ├── _layout.tsx              # Root layout with auth routing
│   ├── login.tsx                # Authentication page
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation
│   │   ├── index.tsx            # Monitoring page
│   │   └── explore.tsx          # Data logs page
│   └── modal.tsx
├── context/
│   └── AuthContext.tsx          # Authentication context
├── services/
│   └── sensorService.ts         # API service
├── constants/
│   └── theme.ts                 # Color theme configuration
├── firebase.config.ts           # Firebase initialization
├── .env.local                   # Environment variables
└── .env.example                 # Example env template
```

---

## 🔐 Authentication Flow

1. **User visits app** → Redirected to login page
2. **Login or Signup** → Firebase authentication
3. **Success** → Redirected to monitoring page
4. **Navigation** → Tabs: Monitor, Data Logs
5. **Logout** → Return to login page

---

## 🐛 Troubleshooting

### **"Failed to fetch sensor data"**
- Ensure backend is running: `node server.js`
- Check backend URL in `.env.local`
- Verify API is accessible: `curl http://localhost:3000/api/sensors`

### **"Firebase Authentication Error"**
- Verify Firebase credentials in `.env.local`
- Ensure Firestore is initialized in Firebase Console
- Check authentication is enabled (Email/Password)

### **"Page shows no data"**
- Check backend is receiving MQTT data
- Verify sensor is publishing to `esp32/sensor/ruangan1`
- Check Firestore has data in `sensorData` collection

### **Real-time updates not working**
- Check API responds to `/api/sensors` endpoint
- Verify polling interval (default 5000ms) in code
- Check browser console for network errors

---

## 📦 Dependencies

Key packages used:
- `firebase` - Authentication & Firestore
- `axios` - HTTP requests
- `react-native-chart-kit` - Charts
- `expo-router` - Navigation
- `react-navigation` - Tab navigation

---

## 🚀 Deployment

### Deploy to Vercel (Web)
```bash
npm run build
vercel deploy
```

### Deploy to Firebase Hosting
```bash
firebase init hosting
firebase deploy
```

### Mobile Build
```bash
# Create Expo account
expo login

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

---

## 📞 Support

For issues or questions:
1. Check this guide
2. Review Firebase Console settings
3. Check backend logs
4. Verify `.env.local` configuration

---

## ✨ Customization

### Change Colors
Edit `constants/theme.ts` - update the `Colors` object

### Change Data Refresh Rate
Edit `app/(tabs)/index.tsx` - change `5000` to desired milliseconds

### Add More Sensors
Edit `sensorService.ts` to add new endpoints

---

**Happy monitoring!** 🎉
