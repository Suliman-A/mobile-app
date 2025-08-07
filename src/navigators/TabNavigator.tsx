import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SvgIcon, SvgIconTypes, Text } from '@/components/atoms';
import { useAppTheme } from '@/hooks';
import { TxKeyPath } from '@/i18n';
import { AppStackParamList, AppStackScreenProps } from '@/navigators';
import * as Screens from '@/screens';
import { AppTheme } from '@/theme/theme.types';

import { sharedScreenOptions } from './screenConfigs';

export type TabNavigationList = {
  Dashboard: undefined;
};

export type TabNavigationProps<T extends keyof TabNavigationList> =
  CompositeScreenProps<
    BottomTabScreenProps<TabNavigationList & AppStackParamList, T>,
    AppStackScreenProps
  >;

const TAB_HEIGHT = 63;

const getOptions = (
  name: TxKeyPath,
  icon: SvgIconTypes,
  colors: AppTheme['colors'],
) => {
  return {
    tabBarLabel: ({ focused }: { focused: boolean }) => (
      <Text
        tx={name}
        weight={'medium'}
        style={[
          styles.tabBarLabel,
          { color: focused ? colors.primary : colors.onBackground },
        ]}
      />
    ),
    tabBarIcon: ({ focused }: { focused: boolean }) => (
      <SvgIcon
        icon={icon}
        color={focused ? colors.primary : colors.onBackground}
        size={20}
      />
    ),
  };
};

const Tab = createBottomTabNavigator<TabNavigationList>();

export const TabNavigator = () => {
  const { bottom } = useSafeAreaInsets();
  const { colors } = useAppTheme();

  return (
    <Tab.Navigator
      initialRouteName={'Dashboard'}
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          { height: bottom + TAB_HEIGHT, backgroundColor: colors.background },
        ],
        tabBarInactiveTintColor: colors.background,
        tabBarActiveTintColor: colors.primary,
        tabBarHideOnKeyboard: false,
        animation: 'shift',
        ...sharedScreenOptions,
      }}
    >
      <Tab.Screen
        name={'Dashboard'}
        component={Screens.DashboardScreen}
        options={getOptions('screens.headerDashboard', 'home', colors)}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 0,
    elevation: 0,
  },
  tabBarLabel: {
    fontSize: 11,
    marginTop: 3,
  },
});
