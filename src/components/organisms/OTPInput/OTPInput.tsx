import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import type { TextInputProps } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import { Text } from '@/components/atoms';
import { useAppTheme } from '@/hooks';
import { spacing, typography } from '@/theme';
import { AppTheme } from '@/theme/theme.types';

type OTPInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  cellCount?: number;
  testID?: string;
};

const CELL_COUNT = 6;

const autoComplete = Platform.select<TextInputProps['autoComplete']>({
  android: 'sms-otp',
  default: 'one-time-code',
});

const OTPInput = ({
  value,
  onChangeText,
  cellCount = CELL_COUNT,
  testID = 'otp-input',
}: OTPInputProps) => {
  const { colors } = useAppTheme();
  const styles = getStyles({ colors });

  const ref = useBlurOnFulfill({ value, cellCount });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: onChangeText,
  });

  return (
    <CodeField
      ref={ref}
      {...props}
      value={value}
      onChangeText={onChangeText}
      cellCount={cellCount}
      rootStyle={styles.codeFieldRoot}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      autoComplete={autoComplete}
      testID={testID}
      renderCell={({ index, symbol, isFocused }) => (
        <Text
          key={index}
          style={[styles.cell, isFocused && styles.focusCell]}
          onLayout={getCellOnLayoutHandler(index)}
        >
          {symbol || (isFocused ? <Cursor /> : '')}
        </Text>
      )}
    />
  );
};

export default OTPInput;

const getStyles = ({ colors }: { colors: AppTheme['colors'] }) =>
  StyleSheet.create({
    codeFieldRoot: {
      marginVertical: spacing.lg,
    },
    cell: {
      width: 60,
      height: 60,
      fontSize: 24,
      borderWidth: 1,
      borderColor: colors.outline,
      borderRadius: 8,
      textAlign: 'center',
      color: colors.onSurface,
      fontFamily: typography.primary.medium,
      backgroundColor: colors.surface,
      textAlignVertical: 'center',
    },
    focusCell: {
      borderColor: colors.primary,
      borderWidth: 2,
    },
  });
