import { configureStore } from '@reduxjs/toolkit';
import navigationSlice from './navigation/store/navigationslice';
import authReducer from './slice/auth/authSlice'; // ✅ adjust path if needed

export const store = configureStore({
  reducer: {
    navigation: navigationSlice,
        auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;