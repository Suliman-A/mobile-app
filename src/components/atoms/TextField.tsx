import React, { forwardRef, JSX, Ref } from 'react';
import { Control, Path, useController } from 'react-hook-form';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { HelperText, TextInput, TextInputProps } from 'react-native-paper';

import { useAppTheme } from '@/hooks';
import { translate, TxKeyPath } from '@/i18n';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObject = Record<string, any>;

export type TextFieldProps<T extends AnyObject> = {
  control: Control<T>;
  name: keyof T;
  labelTx?: TxKeyPath;
  placeholderTx?: TxKeyPath;
  keyboardType?: TextInputProps['keyboardType'];
  containerStyle?: StyleProp<ViewStyle>;
  hideHelperText?: boolean;
} & Omit<TextInputProps, 'ref' | 'error'>;

export const TextFieldComponent = forwardRef(function TextField<
  T extends AnyObject,
>(props: TextFieldProps<T>, ref: Ref<typeof TextInput>) {
  const {
    style: $inputStyleOverride,
    labelTx,
    placeholderTx,
    hideHelperText,
    ...TextInputProps
  } = props;
  const translatedLabel = labelTx ? translate(labelTx) : undefined;
  const translatedPlaceholder = placeholderTx
    ? translate(placeholderTx)
    : undefined;

  const { roundness, colors } = useAppTheme();

  const $inputStyles: StyleProp<TextStyle> = [
    {
      borderBottomEndRadius: roundness,
      borderBottomStartRadius: roundness,
      backgroundColor: colors.background,
    },
    $inputStyleOverride,
  ];

  const { field, fieldState } = useController({
    control: props.control,
    name: props.name as Path<T>,
  });
  const isError = !!fieldState.error?.message;

  return (
    <View style={props.containerStyle}>
      <TextInput
        {...TextInputProps}
        value={field.value}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        underlineStyle={styles.underline}
        onChangeText={field.onChange}
        dense
        keyboardType={props.keyboardType}
        error={isError}
        label={translatedLabel}
        style={$inputStyles}
        placeholder={translatedPlaceholder}
        disabled={field.disabled}
        onBlur={field.onBlur}
      />
      {!hideHelperText && (
        <HelperText type="error" style={styles.helperText} visible={isError}>
          {fieldState.error?.message}
        </HelperText>
      )}
    </View>
  );
  // Typecast here to bypass forwardRef not working with TypeScript generics: https://fettblog.eu/typescript-react-generic-forward-refs/#option-1%3A-type-assertion
}) as <T extends AnyObject>(
  props: TextFieldProps<T> & { ref?: Ref<typeof TextInput> },
) => JSX.Element;

type TextFieldType = typeof TextFieldComponent & {
  Icon: typeof TextInput.Icon;
};

const TextField = TextFieldComponent as TextFieldType;
TextField.Icon = TextInput.Icon;

const styles = StyleSheet.create({
  helperText: {
    minHeight: 28,
  },
  underline: {
    height: 1,
    lineHeight: 0.1,
    margin: 0,
    minHeight: 1,
    padding: 0,
  },
});

export { TextField };
