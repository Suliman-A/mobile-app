import React, { useRef, useState } from 'react';
import { Control, Path, useController } from 'react-hook-form';
import { StyleSheet, TextInput, View, TextInputProps } from 'react-native';
import { HelperText } from 'react-native-paper';

import { Text, TextField } from '@/components/atoms';
import { useAppTheme } from '@/hooks/useAppTheme';
import { translate, TxKeyPath } from '@/i18n';
import { spacing, typography } from '@/theme';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObject = Record<string, any>;

type RoundedTextFieldProps<T extends AnyObject> = {
  labelTx?: TxKeyPath;
  placeholderTx?: TxKeyPath;
  name: Path<T>;
  control: Control<T>;
  numeric?: boolean;
  disableErrors?: boolean;
  labelMaxWidth?: number;
  left?: React.ReactNode;
  secureText?: boolean;
  hideButton?: boolean;
} & TextInputProps;

export const RoundedTextField = <T extends AnyObject>({
  labelTx,
  placeholderTx,
  name,
  control,
  numeric,
  disableErrors = false,
  labelMaxWidth,
  left,
  secureText,
  hideButton = false,
  ...props
}: RoundedTextFieldProps<T>) => {
  const { field, fieldState } = useController({ control, name });
  const { colors } = useAppTheme();
  const translatedLabel = labelTx ? translate(labelTx) : undefined;
  const translatedPlaceholder = placeholderTx
    ? translate(placeholderTx)
    : undefined;
  const isError = !!fieldState.error?.message;
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const [showPassword, setShowPassword] = useState(false);

  const borderColor = isError
    ? colors.error
    : isFocused
      ? colors.primary
      : colors.outline;

  const normalizeDecimalSeparator = (value: string) => {
    return value.replace(/,/g, '.');
  };

  // Modified onDone function
  const onDone = ({ value }: { value: string }) => {
    if (numeric && value !== '') {
      let sanitizedValue = normalizeDecimalSeparator(value);
      sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');

      const parts = sanitizedValue.split('.');

      // Handle multiple dots
      if (parts.length > 2) {
        sanitizedValue = `${parts[0]}.${parts.slice(1).join('')}`;
      }

      // Prevent starting with dot
      if (sanitizedValue === '.') {
        sanitizedValue = '';
      }

      field.onChange({
        target: {
          name,
          value: sanitizedValue,
        },
      });
    } else {
      field.onChange({ target: { name, value } });
    }
  };

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus(); // Устанавливаем фокус при нажатии на текст
    }
  };

  return (
    <View>
      {translatedLabel && !left && (
        <View
          style={{ width: labelMaxWidth ?? 'auto', marginBottom: spacing.sm }}
        >
          <Text
            text={translatedLabel}
            style={{ color: colors.textSecondary, ...styles.label }}
            weight={'medium'}
            onPress={handleFocus}
            numberOfLines={1}
          />
        </View>
      )}
      <View
        style={[styles.root, { backgroundColor: colors.surface, borderColor }]}
      >
        <View style={styles.content}>
          {left && !translatedLabel && <View>{left}</View>}
          <TextInput
            ref={inputRef}
            keyboardType={numeric ? 'decimal-pad' : 'default'}
            value={field.value?.toString() ?? ''}
            placeholder={translatedPlaceholder}
            style={[
              styles.textField,
              { color: isError ? colors.error : colors.onBackground },
            ]}
            onChangeText={(value) => onDone({ value })}
            placeholderTextColor={colors.onBackground}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            secureTextEntry={secureText && !showPassword}
            {...props}
          />
          {secureText && !hideButton && (
            <View style={styles.password}>
              <TextField.Icon
                icon={showPassword ? 'eye-off' : 'eye'}
                color={colors.onBackground}
                onPress={() => setShowPassword((prev) => !prev)}
              />
            </View>
          )}
        </View>
      </View>

      {!disableErrors && (
        <HelperText type="error" style={styles.helperText} visible={isError}>
          {fieldState.error?.message}
        </HelperText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  helperText: {
    margin: 0,
    minHeight: 20,
    padding: 0,
    paddingVertical: 0,
  },
  password: {
    marginRight: 30,
  },
  root: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
  },
  textField: {
    flex: 1,
    fontFamily: typography.primary.normal,
    fontSize: 16,
    textAlign: 'left',
    width: '100%',
  },
});
