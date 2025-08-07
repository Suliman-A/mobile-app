import {
  DMSans_400Regular as dmSansRegular,
  DMSans_500Medium as dmSansMedium,
  DMSans_600SemiBold as dmSansSemiBold,
  DMSans_700Bold as dmSansBold,
} from '@expo-google-fonts/dm-sans';
import { Theme } from '@react-navigation/native';
import { Platform } from 'react-native';
import { configureFonts } from 'react-native-paper';

export const customFontsToLoad = {
  dmSansRegular,
  dmSansMedium,
  dmSansSemiBold,
  dmSansBold,
};

const fonts = {
  dmSans: {
    normal: 'dmSansRegular',
    medium: 'dmSansMedium',
    semiBold: 'dmSansSemiBold',
    bold: 'dmSansBold',
  },
  spaceGrotesk: {
    // Cross-platform Google font.
    light: 'spaceGroteskLight',
    normal: 'spaceGroteskRegular',
    medium: 'spaceGroteskMedium',
    semiBold: 'spaceGroteskSemiBold',
    bold: 'spaceGroteskBold',
  },
  helveticaNeue: {
    // iOS only font.
    thin: 'HelveticaNeue-Thin',
    light: 'HelveticaNeue-Light',
    normal: 'Helvetica Neue',
    medium: 'HelveticaNeue-Medium',
  },
  courier: {
    // iOS only font.
    normal: 'Courier',
  },
  sansSerif: {
    // Android only font.
    thin: 'sans-serif-thin',
    light: 'sans-serif-light',
    normal: 'sans-serif',
    medium: 'sans-serif-medium',
  },
  monospace: {
    // Android only font.
    normal: 'monospace',
  },
};

export const typography = {
  fonts,
  primary: fonts.dmSans,
  secondary: Platform.select({
    ios: fonts.helveticaNeue,
    android: fonts.sansSerif,
  }),
  code: Platform.select({ ios: fonts.courier, android: fonts.monospace }),
};

const baseFont = {
  fontFamily: typography.primary.normal,
} as const;

const baseVariants = configureFonts({ config: baseFont });

const customVariants = {
  headlineSmall: {
    ...baseVariants.headlineSmall,
    fontSize: 14,
    fontFamily: typography.primary.bold,
  },
  headlineMedium: {
    ...baseVariants.headlineMedium,
    fontSize: 18,
    fontFamily: typography.primary.bold,
  },
  headlineLarge: {
    ...baseVariants.headlineLarge,
    fontSize: 22,
    fontFamily: typography.primary.bold,
  },
  default: {
    fontSize: 16,
    fontFamily: typography.primary.normal,
  },
} as const;

const fontConfig = configureFonts({
  config: {
    ...baseVariants,
    ...customVariants,
  },
});

export const themeFonts = configureFonts({ config: fontConfig });

export const navigationFonts: Theme['fonts'] = {
  regular: {
    fontFamily: typography.fonts.dmSans.normal,
    fontWeight: '400',
  },
  medium: {
    fontFamily: typography.fonts.dmSans.medium,
    fontWeight: '500',
  },
  bold: {
    fontFamily: typography.fonts.dmSans.semiBold,
    fontWeight: '600',
  },
  heavy: {
    fontFamily: typography.fonts.dmSans.bold,
    fontWeight: '700',
  },
};
