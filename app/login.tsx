import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('test123');
  const [isSignup, setIsSignup] = useState(true);
  const { login, signup, loading, error, isAuthenticated } = useAuth();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  // Auto-navigate to dashboard when authenticated
  useEffect(() => {
    if (isAuthenticated && !loading) {
      console.log('🚀 User authenticated, navigating to dashboard');
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, loading]);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      console.log('🔐 Starting auth process...');
      if (isSignup) {
        await signup(email, password);
        Alert.alert('Success', 'Account created successfully! Now you can login.');
        setIsSignup(false);
      } else {
        await login(email, password);
        console.log('✅ Login successful, navigation should trigger');
      }
    } catch (error: any) {
      console.error('❌ Auth error caught:', error);
      let errorMessage = 'Authentication failed';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'User not found. Switch to Sign Up to create account.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password.';
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email already in use. Please switch to Login.';
        setIsSignup(false);
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password must be at least 6 characters.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email format.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many attempts. Please wait a moment and try again.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { backgroundColor: colors.primary },
        ]}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={[styles.iconCircle, { borderColor: colors.secondary }]}>
            <Text style={[styles.iconText, { color: colors.secondary }]}>📊</Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            IoT Dashboard
          </Text>
          <Text style={[styles.subtitle, { color: '#999' }]}>
            Real-time Monitoring System
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Email</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.secondary,
                  color: colors.text,
                },
              ]}
              placeholder="Enter your email"
              placeholderTextColor="#666"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Password</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.secondary,
                  color: colors.text,
                },
              ]}
              placeholder="Enter your password"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              editable={!loading}
              secureTextEntry
            />
          </View>

          {/* Auth Button */}
          <TouchableOpacity
            style={[styles.authButton, { backgroundColor: colors.secondary }]}
            onPress={handleAuth}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color={colors.primary} size="large" />
            ) : (
              <Text style={[styles.authButtonText, { color: colors.primary }]}>
                {isSignup ? 'Sign Up' : 'Login'}
              </Text>
            )}
          </TouchableOpacity>

          {/* Toggle signup/login */}
          <View style={styles.toggleContainer}>
            <Text style={{ color: '#999' }}>
              {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            </Text>
            <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
              <Text style={[styles.toggleText, { color: colors.secondary }]}>
                {isSignup ? 'Login' : 'Sign Up'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Demo Credentials */}
        <View style={[styles.demoBox, { backgroundColor: colors.card, borderColor: colors.secondary }]}>
          <Text style={[styles.demoTitle, { color: colors.secondary }]}>Demo Credentials</Text>
          <Text style={{ color: '#999', fontSize: 12, marginTop: 8 }}>
            Email: test@example.com{'\n'}
            Password: test123
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 16,
    backgroundColor: 'rgba(255, 140, 0, 0.1)',
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  formContainer: {
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  authButton: {
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#FF8C00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  authButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  toggleText: {
    fontWeight: '600',
    fontSize: 14,
  },
  demoBox: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 24,
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
});
