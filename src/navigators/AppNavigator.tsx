/**
 * The app navigator (formerly "AppNavigator" and "MainNavigator") is used for the primary
 * navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow which the user will use once logged in.
 */
import {
  NavigationContainer,
  NavigatorScreenParams,
  DefaultTheme as NavigationLightTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import React from 'react';
import { adaptNavigationTheme } from 'react-native-paper';

import { useAppTheme, useThemeManager } from '@/hooks';
import { TabNavigator, TabNavigationList } from '@/navigators/TabNavigator';
import * as Screens from '@/screens';
import { DarkTheme, LightTheme, navigationFonts } from '@/theme';

import { sharedScreenOptions } from './screenConfigs';

/**
 * This type allows TypeScript to know what routes are defined in this navigator
 * as well as what properties (if any) they might take when navigating to them.
 *
 * If no params are allowed, pass through `undefined`. Generally speaking, we
 * recommend using your MobX-State-Tree store(s) to keep application state
 * rather than passing state through navigation params.
 *
 * For more information, see this documentation:
 *   https://reactnavigation.org/docs/params/
 *   https://reactnavigation.org/docs/typescript#type-checking-the-navigator
 *   https://reactnavigation.org/docs/typescript/#organizing-types
 */
export type AppStackParamList = {
  Dashboard: undefined;
  TabNavigation: NavigatorScreenParams<TabNavigationList>;
  OTP: undefined;
  Settings: undefined;
  PersonalInformation: undefined;
  AddressAndContacts: undefined;
  Signature: undefined;
  UploadID: undefined;
  // IGNITE_GENERATOR_ANCHOR_APP_STACK_PARAM_LIST
};

export type AppStackScreenProps<
  T extends keyof AppStackParamList = keyof AppStackParamList,
> = NativeStackScreenProps<AppStackParamList, T>;

// Documentation: https://reactnavigation.org/docs/stack-navigator/
export const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack = () => {
  const { colors } = useAppTheme();

  return (
    <Stack.Navigator
      initialRouteName="PersonalInformation"
      screenOptions={{
        headerShown: false,
        navigationBarColor: colors.background,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
        ...sharedScreenOptions,
      }}
    >
      <Stack.Screen name="Settings" component={Screens.SettingsScreen} />
      <Stack.Screen name="OTP" component={Screens.OTPScreen} />
      <Stack.Screen name="TabNavigation" component={TabNavigator} />
      <Stack.Screen
        name="PersonalInformation"
        component={Screens.PersonalInformation}
      />
      <Stack.Screen
        name="AddressAndContacts"
        component={Screens.AddressAndContacts}
      />
      <Stack.Screen name="Signature" component={Screens.Signature} />
      <Stack.Screen name="UploadID" component={Screens.UploadIDScreen} />
    </Stack.Navigator>
  );
};

const adaptTheme = adaptNavigationTheme({
  reactNavigationLight: NavigationLightTheme,
  reactNavigationDark: NavigationDarkTheme,
  materialDark: DarkTheme,
  materialLight: LightTheme,
});

const fonts = navigationFonts;

export type NavigationProps = Partial<
  React.ComponentProps<typeof NavigationContainer>
> & { hideSplashScreen: () => void };

export const AppNavigator = (props: NavigationProps) => {
  const { isDark } = useThemeManager();

  const navigationTheme = isDark
    ? { ...adaptTheme.DarkTheme, fonts }
    : { ...adaptTheme.LightTheme, fonts };

  return (
    <NavigationContainer
      onReady={() => setTimeout(() => props.hideSplashScreen(), 0)}
      theme={navigationTheme}
      {...props}
    >
      <AppStack />
    </NavigationContainer>
  );
};
