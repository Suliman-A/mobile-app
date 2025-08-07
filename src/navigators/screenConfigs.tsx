import React from 'react';
import { Platform, StyleSheet } from 'react-native';

import { Button } from '@/components/atoms';

export const sharedScreenOptions: {
  headerBackButtonDisplayMode: 'default' | 'minimal' | 'generic';
} = {
  headerBackButtonDisplayMode: 'minimal',
};

export const spaceInHeader = {
  contentStyle: { paddingTop: Platform.OS === 'ios' ? 10 : 5 },
};

export const modalScreenOptions = (navigation: unknown) => {
  return {
    ...sharedScreenOptions,
    presentation: 'modal',
    headerBackVisible: Platform.OS === 'android',
    // related iOS issue: https://github.com/react-navigation/react-navigation/issues/10470

    headerLeft: () =>
      Platform.OS !== 'android' && (
        <>
          <Button
            tx="common.cancel"
            labelStyle={styles.headerButtonText}
            onPress={() => (navigation as any).goBack()}
          />
        </>
      ),
  } as const;
};

export const modalCloseScreenOptions = () => {
  return {
    headerShown: false,
    animation: 'fade_from_bottom',
    presentation: 'modal',
  } as const;
};

export const styles = StyleSheet.create({
  headerButtonText: {
    fontSize: 16,
  },
});
