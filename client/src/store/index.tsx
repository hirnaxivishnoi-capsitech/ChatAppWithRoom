import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import storage from 'redux-persist/lib/storage';
import { persistReducer } from "redux-persist";
import { encryptTransform } from "redux-persist-transform-encrypt";
import persistStore from "redux-persist/es/persistStore";

const encryptor = encryptTransform({
  secretKey: `${import.meta.env.VITE_SECRET_KEY}`,
  onError: function (error) {
    console.error('Encryption/Decryption Error:', error);
  },
});

const persistConfig = {
  key: "root",
  storage,
  transforms: [encryptor],
};

const rootReducer = combineReducers({
  auth: authReducer,
});

const persistedReducer = persistReducer<ReturnType<typeof rootReducer>>(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// ---------- DEV ONLY: readable state copy in sessionStorage for debugging ----------
if (import.meta.env.DEV) {
  store.subscribe(() => {
    try {
      sessionStorage.setItem("state", JSON.stringify(store.getState()));
    } catch (e) {
      console.log(e);
    }
  });
} else {
  sessionStorage.removeItem("state");
}
 

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
