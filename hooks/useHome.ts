import { useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@context/AuthContext';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const useHome = () => {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated, router]);

  const handleLogout = useCallback(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              router.replace('/(auth)/login');
              if(user?.provider === 'google') {
                await GoogleSignin.signOut();
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  }, [logout, router]);

  const getDisplayName = useCallback(() => {
    if (user?.name) return user.name;
    if (user?.email) return user.email;
    if (user?.phone) return user.phone;
    return 'User';
  }, [user]);

  const getIdentifier = useCallback(() => {
    if (user?.email) return user.email;
    if (user?.phone) return user.phone;
    return 'N/A';
  }, [user]);

  const getIdentifierLabel = useCallback(() => {
    return user?.email ? 'Email:' : 'Phone:';
  }, [user]);

  const getProviderName = useCallback(() => {
    return user?.provider === 'google' ? 'Google OAuth' : 'OTP';
  }, [user]);

  return {
    user,
    isAuthenticated,
    handleLogout,
    getDisplayName,
    getIdentifier,
    getIdentifierLabel,
    getProviderName,
  };
};

