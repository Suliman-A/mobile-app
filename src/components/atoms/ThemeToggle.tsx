import React from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton } from 'react-native-paper';

import { useThemeManager } from '@/hooks';
import { useAppTheme } from '@/hooks/useAppTheme';
import { spacing } from '@/theme';

const ThemeToggle = () => {
  const { colors } = useAppTheme();
  const { isDark, toggleTheme } = useThemeManager();

  return (
    <View style={[styles.container]}>
      <IconButton
        icon={isDark ? 'weather-sunny' : 'weather-night'}
        size={24}
        onPress={toggleTheme}
        iconColor={colors.onSurface}
        style={[
          styles.button,
          {
            backgroundColor: colors.surface,
            borderColor: colors.outline,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.xl,
    zIndex: 1000,
  },
  button: {
    borderWidth: 1,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default ThemeToggle;
