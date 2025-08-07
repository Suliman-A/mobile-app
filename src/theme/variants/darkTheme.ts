import { MD3DarkTheme as PaperDarkTheme } from 'react-native-paper';

import { themeFonts } from '@/theme/fonts';
import { AppTheme } from '@/theme/theme.types';

export const DarkTheme: AppTheme = {
  ...PaperDarkTheme,
  colors: {
    primary: '#1E6BFB', // blue
    onPrimary: '#ffffff', // white
    primaryContainer: '#85cd23', // green
    onPrimaryContainer: '#b6e87c', // light green

    secondary: '#1a1d23', // dark gray
    onSecondary: '#ffffff', // white
    secondaryContainer: '#1d2129', // dark gray
    onSecondaryContainer: '#ffffff', // white

    tertiary: '#54d7f3', // cyan
    onTertiary: '#003640', // dark cyan
    tertiaryContainer: '#004e5b', // dark cyan
    onTertiaryContainer: '#a9edff', // light cyan

    error: '#D96B71', // red
    onError: '#690005', // dark red
    errorContainer: '#93000a', // dark red
    onErrorContainer: '#ffb4ab', // light red

    background: '#13161B', // dark gray
    onBackground: '#ffffff', // white

    surface: '#22262F', // dark gray
    onSurface: '#F0F0F1', // light gray
    surfaceVariant: '#94979C', // gray
    onSurfaceVariant: '#94979C', // gray

    outline: '#373A41', // dark gray
    outlineVariant: '#34363e', // dark gray

    shadow: '#000000', // black
    scrim: '#000000', // black
    inverseSurface: '#ece0e0', // light gray
    inverseOnSurface: '#362f2f', // dark gray
    inversePrimary: '#a5364d', // red
    elevation: {
      level0: '#00000000', // transparent
      level1: '#94979C', // grey shade 400
      level2: '#85888E', // grey shade 500
      level3: '#61656C', // grey shade 600
      level4: '#373A41', // grey shade 700
      level5: '#22262F', // grey shade 800
    },
    textSecondary: '#85888E', // grey shade 500
    textTertiary: '#CECFD2', // grey shade 300
    yellow: '#FFCC00', // yellow
    surfaceDisabled: '#ece0e01f', // light gray with opacity
    onSurfaceDisabled: '#ece0e061', // light gray with opacity
    backdrop: '#25252554', // dark gray with opacity
    brand: '#95FF00', // lime green
  },
  fonts: themeFonts,
};
