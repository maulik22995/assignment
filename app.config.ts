import { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Assignment Fountane",
  slug: "assignment-fountane",
  scheme: "assignment-fountane",
  extra: {
    ...config.extra,
    IOS_CLIENT_ID: process.env.IOS_CLIENT_ID,
    IOS_URL_SCHEME: process.env.IOS_URL_SCHEME,
  },
  plugins: [
    ...(config.plugins || []),
    [
      "@react-native-google-signin/google-signin",
      {
        iosUrlScheme: process.env.IOS_URL_SCHEME,
      },
    ],
  ],
});
