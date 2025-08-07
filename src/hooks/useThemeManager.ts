import { useColorScheme } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import {
  themeActions,
  selectThemeMode,
  selectSystemTheme,
} from '@/redux/slices/theme.slice';
import { DarkTheme, LightTheme } from '@/theme';

export const useThemeManager = () => {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);
  const systemTheme = useSelector(selectSystemTheme);
  const systemColorScheme = useColorScheme();

  // Determine which theme to use
  const getCurrentTheme = () => {
    if (systemTheme) {
      return systemColorScheme === 'dark' ? DarkTheme : LightTheme;
    }
    return themeMode === 'dark' ? DarkTheme : LightTheme;
  };

  // Theme switching functions
  const setLightTheme = () => {
    dispatch(themeActions.setThemeMode('light'));
  };

  const setDarkTheme = () => {
    dispatch(themeActions.setThemeMode('dark'));
  };

  const toggleTheme = () => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    dispatch(themeActions.setThemeMode(newMode));
  };

  const setSystemTheme = (enabled: boolean) => {
    dispatch(themeActions.setSystemTheme(enabled));
  };

  return {
    theme: getCurrentTheme(),
    themeMode,
    systemTheme,
    isDark: getCurrentTheme() === DarkTheme,
    setLightTheme,
    setDarkTheme,
    toggleTheme,
    setSystemTheme,
  };
};
