# ❓ FAQ & Troubleshooting Guide

## 🚀 Getting Started Issues

### Q: "npm install fails"
**A:** Try these steps:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Q: "Port 3000 already in use"
**A:** Either:
1. Kill the process using port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:3000 | xargs kill -9
   ```
2. Or use a different port in backend:
   ```javascript
   app.listen(3001, () => {...})  // Change 3000 to 3001
   ```
   Then update `.env.local`:
   ```env
   EXPO_PUBLIC_API_URL=http://localhost:3001/api
   ```

### Q: "expo command not found"
**A:** Install expo globally:
```bash
npm install -g expo-cli
```

---

## 🔐 Authentication Issues

### Q: "Firebase authentication not working"
**A:** Check these:
1. Firebase credentials in `.env.local` are correct
2. Firebase project has Authentication enabled
3. Email/Password sign-in method is enabled in Firebase Console
4. Internet connection is working

### Q: "Can't login with test credentials"
**A:** Try:
1. Create a new account via Signup instead
2. Verify `.env.local` has correct Firebase credentials
3. Check Firebase Console → Authentication → Users
4. Manually create the test account if missing

### Q: "Stuck on login page after successful login"
**A:** 
1. Check browser console for errors (F12 → Console)
2. Verify `AuthContext.tsx` is properly wrapping the app
3. Check that `useAuth()` is being called in root layout
4. Clear browser cache and refresh

---

## 📡 Backend & API Issues

### Q: "Error: Connect to API failed"
**A:** 
1. Verify backend is running:
   ```bash
   cd ../esp32-backend
   node server.js
   ```
2. Check it prints: `Server API berjalan di http://localhost:3000`
3. Test manually:
   ```bash
   curl http://localhost:3000/api/sensors
   ```
4. Verify `EXPO_PUBLIC_API_URL` in `.env.local` is correct

### Q: "Backend runs but no data appears"
**A:**
1. Check sensor is publishing MQTT data to: `esp32/sensor/ruangan1`
2. Verify Firestore has data in `sensorData` collection
3. Check backend logs for MQTT messages
4. Verify data format matches API response structure

### Q: "MQTT broker connection failed"
**A:**
1. Backend uses public HiveMQ broker: `mqtt://broker.hivemq.com`
2. Check internet connection
3. Try restarting backend server
4. If still failing, your network might block MQTT - try different broker

---

## 📊 Data & Charts Issues

### Q: "Chart not showing"
**A:**
1. Verify at least 2 data points exist
2. Check browser console for errors
3. Ensure `react-native-chart-kit` is installed
4. Verify temperature values are numbers
5. Clear app cache and restart

### Q: "Real-time data not updating"
**A:**
1. Check polling interval in `app/(tabs)/index.tsx` (default 5000ms)
2. Verify API endpoint returns data
3. Check browser network tab (F12 → Network)
4. Ensure backend is still running
5. Try manual refresh (pull down)

### Q: "No data in Data Logs page"
**A:**
1. Verify backend has sensor data
2. Check API endpoint: `curl http://localhost:3000/api/sensors`
3. Ensure Firestore security rules allow read access
4. Try refreshing the page
5. Check browser console for errors

---

## 🎨 UI/Visual Issues

### Q: "Colors look wrong / not black and orange"
**A:**
1. Check `constants/theme.ts` has correct color values
2. Reload the app completely
3. Clear browser cache (Ctrl+Shift+Delete)
4. Verify you're in dark mode (phone settings)

### Q: "Text is too small/large"
**A:** Edit font sizes in the component files or `theme.ts`

### Q: "Chart is cut off / not visible"
**A:**
1. Check screen dimensions
2. Try rotating device
3. Verify `LineChart` width is set correctly
4. Check responsive breakpoints

### Q: "Tab navigation not showing"
**A:**
1. Verify you're authenticated (not on login page)
2. Check `app/(tabs)/_layout.tsx` is correctly configured
3. Ensure user is logged in

---

## 🔑 Environment & Configuration Issues

### Q: ".env.local file not loading"
**A:**
1. Ensure `.env.local` is in project root
2. Variables must start with `EXPO_PUBLIC_` for Expo
3. Restart app after changing `.env.local`
4. Try using `.env` instead if `.env.local` doesn't work
5. Check for typos in variable names

### Q: "Firebase config says 'YOUR_API_KEY'"
**A:**
1. You need to add real Firebase credentials
2. Get them from Firebase Console → Project Settings
3. Replace placeholders in `.env.local`
4. Don't share these credentials publicly!

### Q: "How do I get Firebase credentials?"
**A:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `tubes-telemetri-dan-mc`
3. Click ⚙️ → Project Settings
4. Under "Your apps" → Select Web app
5. Copy the config object
6. Paste values into `.env.local`

---

## 📱 Mobile-Specific Issues

### Q: "App crashes on Android"
**A:**
1. Check native error logs:
   ```bash
   adb logcat
   ```
2. Verify all dependencies are installed
3. Check `gradle` configuration
4. Try: `npm run android -- --reset-cache`

### Q: "iOS build fails"
**A:**
1. Ensure you have iOS build tools installed
2. Clear Xcode cache:
   ```bash
   rm -rf ~/Library/Developer/Xcode/DerivedData/*
   ```
3. Run: `npm run ios -- --clean`

### Q: "Blank white screen on mobile"
**A:**
1. Check console for JS errors
2. Verify Firebase config is correct
3. Ensure network access is available
4. Try hard-refreshing the app (force close and reopen)

---

## 🌐 Web/Browser Issues

### Q: "App doesn't work in web browser"
**A:**
1. Run: `npm run web`
2. Use Port 19006 (default)
3. Ensure backend is running
4. Check browser console (F12)

### Q: "CORS errors in browser console"
**A:**
1. This means backend isn't configured for CORS
2. Backend (`server.js`) should have: `app.use(cors())`
3. Verify it's installed: `npm list cors`
4. Restart backend after checking

### Q: "Network requests failing"
**A:**
1. Check browser Network tab (F12)
2. Verify backend URL in `.env.local`
3. Ensure backend is running
4. Check CORS headers

---

## 🐛 Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| `Cannot find module 'firebase'` | Firebase not installed | `npm install firebase` |
| `useAuth must be used within AuthProvider` | AuthProvider not wrapping app | Check `app/_layout.tsx` |
| `404 Not Found /api/sensors` | Backend not running | Start backend: `node server.js` |
| `Network request failed` | Cannot reach API | Check `EXPO_PUBLIC_API_URL` |
| `Firebase config is invalid` | Wrong credentials | Update `.env.local` |
| `User not found` | Account doesn't exist | Create account via signup |
| `PERMISSION_DENIED: Missing read permission` | Firestore rules | Update Firebase security rules |

---

## 📞 Getting More Help

1. **Check Firebase Docs:** https://firebase.google.com/docs
2. **Expo Documentation:** https://docs.expo.dev
3. **React Native:** https://reactnative.dev
4. **Check browser console** (F12 → Console tab)
5. **Check backend logs** when running `node server.js`

---

## ✅ Quick Verification Checklist

Before reporting an issue, verify:
- [ ] Backend is running: `node server.js`
- [ ] `.env.local` has correct Firebase credentials
- [ ] `EXPO_PUBLIC_API_URL` points to backend
- [ ] Network requests work: `curl http://localhost:3000/api/sensors`
- [ ] Firebase project exists and is configured
- [ ] Authentication is enabled in Firebase
- [ ] Firestore has data
- [ ] App dependencies installed: `npm install`
- [ ] No console errors (F12 → Console)
- [ ] Browser cache cleared

---

## 🎯 Performance Tips

- **Slow data updates?** Reduce polling interval in `index.tsx`
- **Memory issues?** Limit chart data points (currently 10)
- **Large datasets?** Add pagination in data logs
- **Battery drain?** Increase polling interval (default 5000ms)

---

## 💾 Data & Backup

- Firebase Firestore auto-backs up data
- Export backup: Firebase Console → Firestore → Export
- No local data is stored on device (all in Firestore)

---

**Can't find your issue here?** Check:
1. Browser console error message
2. Backend logs
3. Firebase Console status
4. Network connectivity

Good luck! 🚀
