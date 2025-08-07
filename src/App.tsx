import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { PaperProvider } from 'react-native-paper';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { Provider as StoreProvider, useDispatch } from 'react-redux';

import { useThemeManager } from '@/hooks';
import { AppNavigator } from '@/navigators';
import { initializeTheme } from '@/redux/slices/theme.slice';
import { AppDispatch, store } from '@/redux/store';
import { customFontsToLoad } from '@/theme';

type RootProps = {
  hideSplashScreen: () => Promise<void>;
};

const Root = (props: RootProps) => {
  const { hideSplashScreen } = props;

  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useThemeManager();

  useEffect(() => {
    dispatch(initializeTheme());
  }, [dispatch]);
  return (
    <PaperProvider theme={theme}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <AppNavigator hideSplashScreen={hideSplashScreen} />
      </SafeAreaProvider>
    </PaperProvider>
  );
};

const App = () => {
  SplashScreen.preventAutoHideAsync();

  const [areFontsLoaded, fontLoadError] = useFonts(customFontsToLoad);

  if (!areFontsLoaded && !fontLoadError) {
    return null;
  }
  return (
    <StoreProvider store={store}>
      <Root hideSplashScreen={SplashScreen.hideAsync} />
    </StoreProvider>
  );
};

export default App;
