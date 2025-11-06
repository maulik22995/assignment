import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { User } from "@context/AuthContext";
import config from "@config/config";

/**
 * Initialize Google Sign-In configuration
 * Should be called once when the app starts
 */
export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    iosClientId: config.iosClientId,
  });
};

/**
 * Initiate Google OAuth flow using @react-native-google-signin/google-signin
 */
export const initiateGoogleAuth = async (): Promise<User> => {
  try {
    // Check if Google Play Services are available (Android only)
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    // Sign in
    const userInfo = await GoogleSignin.signIn();

    if (!userInfo.data) {
      throw new Error("Google sign-in failed: No user data received");
    }

    const userData = userInfo.data.user;

    // Create user object
    const user: User = {
      id: userData.id,
      email: userData.email,
      name: userData.name || undefined,
      photo: userData.photo || undefined,
      provider: "google",
    };

    return user;
  } catch (error: any) {
    // Handle user cancellation
    if (error.code === "SIGN_IN_CANCELLED") {
      throw new Error("Google sign-in was cancelled");
    }

    // Handle other errors
    if (error.code === "SIGN_IN_REQUIRED") {
      throw new Error("Google sign-in is required");
    }

    throw new Error(error.message || "Google sign-in failed");
  }
};
