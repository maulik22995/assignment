import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { AppButton } from '@components/AppButton';
import { useColor } from '@context/ThemeContext';
import { useHome } from '@hooks/useHome';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Palette } from '@theme/color';

export default function HomeScreen() {
  const { color } = useColor();
  const styles = homeScreenStyles(color);
  const {
    user,
    isAuthenticated,
    handleLogout,
    getDisplayName,
    getIdentifier,
    getIdentifierLabel,
    getProviderName,
  } = useHome();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Welcome!
        </Text>
        <Text style={styles.subtitle}>
          You're successfully logged in
        </Text>
      </View>

      <View style={styles.card}>
        {user?.photo && (
          <Image source={{ uri: user.photo }} style={styles.avatar} />
        )}
        
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>
              {getDisplayName()}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>
              {getIdentifierLabel()}
            </Text>
            <Text style={styles.value}>
              {getIdentifier()}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Provider:</Text>
            <Text style={styles.value}>
              {getProviderName()}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>User ID:</Text>
            <Text
              style={styles.userIdValue}
              numberOfLines={1}
            >
              {user?.id}
            </Text>
          </View>
        </View>
      </View>

      <AppButton
        title="Logout"
        onPress={handleLogout}
        variant="danger"
        fullWidth
        style={styles.logoutButton}
        accessibilityLabel="Logout"
        accessibilityHint="Click to logout from your account"
      />
    </SafeAreaView>
  );
}

const homeScreenStyles = (color: Palette) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: color.textColor,
  },
  subtitle: {
    fontSize: 16,
    color: color.secondaryColor,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    backgroundColor: color.backgroundColor,
    borderColor: color.dividerColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignSelf: 'center',
    marginBottom: 24,
  },
  infoContainer: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    color: color.secondaryColor,
  },
  value: {
    fontSize: 14,
    flex: 2,
    textAlign: 'right',
    color: color.textColor,
  },
  userIdValue: {
    fontSize: 12,
    flex: 2,
    textAlign: 'right',
    color: color.textColor,
  },
  logoutButton: {
    marginTop: 16,
  },
});

