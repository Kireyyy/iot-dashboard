import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { browserLocalPersistence, getAuth, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyCP-3j2TYT6ZIgEjQqhA8NSGJfgn1zcAqM',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'tubes-telemetri-dan-mc.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'tubes-telemetri-dan-mc',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'tubes-telemetri-dan-mc.firebasestorage.app',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '626148446527',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:626148446527:web:5d9e8a514621017822438a',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export let auth: any;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try {
    // Dynamically require the react-native auth helpers to avoid TS import errors
    // @ts-ignore
    const rnAuth = require('firebase/auth/react-native');
    // @ts-ignore
    auth = rnAuth.initializeAuth(app, {
      // @ts-ignore
      persistence: rnAuth.getReactNativePersistence(AsyncStorage),
    });
  } catch (err) {
    console.warn('React Native auth helpers not available, falling back to getAuth:', err);
    auth = getAuth(app);
  }
}

// Set persistence only on web
if (Platform.OS === 'web') {
  try {
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn('Failed to set persistence:', err);
    });
  } catch (error) {
    console.warn('Persistence setup error:', error);
  }
}

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

console.log('Firebase initialized with project:', firebaseConfig.projectId);

export default app;
