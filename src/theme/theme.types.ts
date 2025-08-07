import { MD3Theme } from 'react-native-paper';

export type HexColor = `#${string}`;

type CustomThemeColors = {
  yellow: HexColor;
  brand: HexColor;
  textSecondary: HexColor;
  textTertiary: HexColor;
};

type TransformStringColorsToHex<T> = {
  [K in keyof T]: T[K] extends string
    ? HexColor
    : TransformStringColorsToHex<T[K]>;
};
type MD3ColorsRGB = TransformStringColorsToHex<MD3Theme['colors']>;

export type AppTheme = MD3Theme & {
  colors: MD3ColorsRGB & CustomThemeColors;
};
