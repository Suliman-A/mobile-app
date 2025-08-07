import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

import { RootState } from '../store';

// Define the theme mode type
type ThemeMode = 'light' | 'dark';

// Define the theme state interface
type ThemeState = {
  mode: ThemeMode;
  system: boolean;
  initialized: boolean;
};

// Define the theme payload interface
type ThemePayload = {
  mode: ThemeMode;
  system: boolean;
};

const initialState: ThemeState = {
  mode: 'light',
  system: false,
  initialized: false,
};

// Async thunk to initialize theme from storage
export const initializeTheme = createAsyncThunk(
  'theme/initialize',
  async (): Promise<ThemePayload> => {
    try {
      const savedTheme = await AsyncStorage.getItem('APP_THEME');
      if (savedTheme) {
        return JSON.parse(savedTheme);
      }
    } catch (error) {
      console.warn('Failed to load theme from storage:', error);
    }
    return { mode: 'light', system: false };
  },
);

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.system = false;
      // store theme locally
      AsyncStorage.setItem(
        'APP_THEME',
        JSON.stringify({ mode: action.payload, system: false }),
      );
    },
    setSystemTheme: (state, action: PayloadAction<boolean>) => {
      state.system = action.payload;
      // store theme locally
      AsyncStorage.setItem(
        'APP_THEME',
        JSON.stringify({ mode: state.mode, system: action.payload }),
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(initializeTheme.fulfilled, (state, action) => {
      state.mode = action.payload.mode;
      state.system = action.payload.system;
      state.initialized = true;
    });
  },
});

export const themeActions = themeSlice.actions;

// Selectors with proper typing
export const selectTheme = (state: RootState) => state.theme;
export const selectThemeMode = (state: RootState) => state.theme.mode;
export const selectSystemTheme = (state: RootState) => state.theme.system;
export const selectThemeInitialized = (state: RootState) =>
  state.theme.initialized;

export default themeSlice.reducer;
