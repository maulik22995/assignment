import * as SecureStore from "expo-secure-store";
import { STORAGES_KEY } from "@constants/storageKeys";

export type dataStoreType = "string" | "boolean" | "number" | "object";

export const getData = async (key: STORAGES_KEY, _type?: dataStoreType) => {
  try {
    const data = await SecureStore.getItemAsync(key);
    if (data) {
      const parseData = JSON.parse(data);
      return parseData;
    }
  } catch (error) {
    console.log("storage getData", error);
  }
};

export const setData = async (key: STORAGES_KEY, value: any) => {
  try {
    const jsonValue = JSON.stringify(value);
    await SecureStore.setItemAsync(key, jsonValue);
  } catch (error) {
    console.log("storage setData", error);
  }
};

export const deleteStorage = async (key: STORAGES_KEY) => {
  return await SecureStore.deleteItemAsync(key);
};

export const storage = {
  deleteStorage,
  getData,
  setData,
};

export type Storage = typeof storage;
