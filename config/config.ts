import Constants from "expo-constants";

const IOS_CLIENT_ID = Constants.expoConfig?.extra?.IOS_CLIENT_ID;
const IOS_URL_SCHEME = Constants.expoConfig?.extra?.IOS_URL_SCHEME;

console.log("app config -------->", IOS_CLIENT_ID, IOS_URL_SCHEME);

interface Config {
  iosClientId: string;
  iosUrlScheme: string;
}

const config: Config = {
  iosClientId: IOS_CLIENT_ID,
  iosUrlScheme: IOS_URL_SCHEME,
};

export default config;
