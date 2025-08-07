import { MD3LightTheme as PaperLightTheme } from 'react-native-paper';

import { themeFonts } from '@/theme/fonts';
import { AppTheme } from '@/theme/theme.types';

export const LightTheme: AppTheme = {
  ...PaperLightTheme,
  colors: {
    primary: '#1157cb', // blue
    onPrimary: '#ffffff', // white
    primaryContainer: '#dae2ff', // light blue
    onPrimaryContainer: '#001847', // dark blue

    secondary: '#f17085', // pink
    onSecondary: '#ffffff', // white
    secondaryContainer: '#ffd9dc', // light pink
    onSecondaryContainer: '#400011', // dark red

    tertiary: '#006879', // teal
    onTertiary: '#ffffff', // white
    tertiaryContainer: '#a9edff', // light teal
    onTertiaryContainer: '#001f26', // dark teal

    error: '#ba1a1a', // red
    onError: '#ffffff', // white
    errorContainer: '#ffdad6', // light red
    onErrorContainer: '#410002', // dark red

    background: '#F8FAFC', // light gray
    onBackground: '##181D27', // black

    surface: '#ffffff', // white
    onSurface: '#181D27', // black
    surfaceVariant: '##697586', // light pink
    onSurfaceVariant: '#5F7488', // grey 500

    outline: '#D5D7DA', // light gray
    outlineVariant: '#d7c1c3', // light pink

    shadow: '#000000', // black
    scrim: '#000000', // black
    inverseSurface: '#362f2f', // dark gray
    inverseOnSurface: '#fbeeee', // light pink
    inversePrimary: '#ffb2bb', // light pink
    elevation: {
      level0: '#00000000', // transparent
      level1: '#A4A7AE', // grey shade 400
      level2: '#717680', // grey shade 500
      level3: '#535862', // grey shade 600
      level4: '#414651', // grey shade 700
      level5: '#252B37', // grey shade 800
    },
    textSecondary: '##414651', // grey 700
    textTertiary: '#535862', // grey 600
    yellow: '#FFCC00', // yellow
    surfaceDisabled: '#201a1b1f', // dark gray with opacity
    onSurfaceDisabled: '#201a1b61', // dark gray with opacity
    backdrop: '#3a2d2e66', // dark gray with opacity
    brand: '#95FF00', // lime green
  },
  fonts: themeFonts,
};
