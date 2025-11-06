import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@context/AuthContext';
import { useColor } from '@context/ThemeContext';

export default function Index() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const { color } = useColor();

  useEffect(() => {
    console.log('index called ------->', isAuthenticated);
    if (loading) return;

    if (isAuthenticated) {
      router.replace('/(home)');
    } else {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated, loading, router]);

  return (
    <View style={[styles.container, { backgroundColor: color.backgroundColor }]}>
      <ActivityIndicator size="large" color={color.primaryColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

