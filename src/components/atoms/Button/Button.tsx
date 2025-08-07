import { TranslateOptions } from 'i18n-js';
import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import {
  Button as ButtonPaper,
  ButtonProps as ButtonPaperProps,
} from 'react-native-paper';

import { TextProps } from '@/components/atoms';
import { useAppTheme, useThemeManager } from '@/hooks';
import { translate } from '@/i18n';
import { spacing, typography } from '@/theme';

type ButtonProps = {
  tx?: TextProps['tx'];
  txOptions?: TranslateOptions;
  children?: React.ReactNode;
  disableBoldFont?: boolean;
  noSpacing?: boolean;
} & Omit<ButtonPaperProps, 'children'>;

const Button = memo(({ tx, txOptions, ...props }: ButtonProps) => {
  const i18nText = tx && translate(tx, txOptions);
  const {
    style: $styleOverride,
    labelStyle: $labelStyleOverride,
    disableBoldFont,
    noSpacing,
  } = props;

  const { colors } = useAppTheme();
  const { isDark } = useThemeManager();
  const isOutlined = props.mode === 'outlined';

  const outlinedStyle = isOutlined
    ? {
        button: {
          backgroundColor: colors.surface,
          borderColor: isDark ? colors.onPrimary : colors.outline,
        },
        label: {
          color: colors.onBackground,
        },
      }
    : {};

  return (
    <ButtonPaper
      {...props}
      style={[
        styles.button,
        { marginBottom: noSpacing ? undefined : spacing.md },
        outlinedStyle.button,
        $styleOverride,
      ]}
      disabled={props.disabled || props.loading}
      labelStyle={[
        outlinedStyle.label,
        styles.label,
        {
          fontFamily: disableBoldFont
            ? typography.primary.medium
            : typography.primary.semiBold,
        },
        $labelStyleOverride,
      ]}
    >
      {i18nText}
    </ButtonPaper>
  );
});

Button.displayName = 'Button';
export default Button;

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 19,
    textAlignVertical: 'center',
  },
});
