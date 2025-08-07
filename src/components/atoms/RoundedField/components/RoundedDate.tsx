import moment from 'moment';
import React, { useState } from 'react';
import { Control, Path, useController } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { HelperText } from 'react-native-paper';

import {
  DatePicker,
  DatePickerMode,
  Icon,
  Text,
  TouchableRipple,
} from '@/components/atoms';
import { useAppTheme } from '@/hooks/useAppTheme';
import { translate, TxKeyPath } from '@/i18n';
import { spacing } from '@/theme';

import { RoundedField } from '../RoundedField';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObject = Record<string, any>;

type RoundedDateProps<T extends AnyObject> = {
  labelTx: TxKeyPath;
  name: Path<T>;
  control: Control<T>;
  labelMaxWidth?: number;
  enableErrors?: boolean;
  enableTime?: boolean;
};

export const RoundedDate = <T extends AnyObject>({
  labelTx,
  name,
  control,
  labelMaxWidth,
  enableErrors = false,
  enableTime = false,
}: RoundedDateProps<T>) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<DatePickerMode>('date');

  const { colors } = useAppTheme();
  const { field, fieldState } = useController({ control, name });
  const translatedLabel = translate(labelTx);
  const isError = !!fieldState.error?.message;

  const showDateDialog = () => {
    setMode('date');
    showDialog();
  };

  const showTimeDialog = () => {
    setMode('time');
    showDialog();
  };

  const showDialog = () => {
    setOpen(true);
  };
  const hideDialog = () => setOpen(false);

  const onDone = (date: Date) => {
    // Order matters, here is a bug: https://github.com/react-native-datetimepicker/datetimepicker/issues/54#issuecomment-553826672
    hideDialog();
    const formattedDate = moment(date).format('MM/DD/YYYY');
    field.onChange({ target: { name, value: formattedDate } });
  };

  return (
    <View style={{ marginBottom: spacing.md }}>
      {translatedLabel && (
        <View
          style={{ width: labelMaxWidth ?? 'auto', marginBottom: spacing.sm }}
        >
          <Text
            text={translatedLabel}
            style={{ color: colors.onBackground }}
            weight={'medium'}
            numberOfLines={1}
          />
        </View>
      )}
      <RoundedField onPress={showDialog} color={colors.surface}>
        <View style={styles.content}>
          <View style={styles.dateContainer}>
            <TouchableRipple onPress={showDateDialog}>
              <Text
                text={field.value || 'MM/DD/YYYY'}
                style={{
                  color: field.value
                    ? colors.onBackground
                    : colors.onSurfaceVariant,
                }}
              />
            </TouchableRipple>
            {enableTime && (
              <TouchableRipple onPress={showTimeDialog}>
                <Text
                  style={{ color: colors.onBackground }}
                  text={field.value ? field.value : ''}
                />
              </TouchableRipple>
            )}
          </View>

          <Icon icon={'calendar'} size={16} color={colors.onBackground} />
        </View>
      </RoundedField>

      {enableErrors && (
        <HelperText type="error" style={styles.helperText} visible={isError}>
          {fieldState.error?.message}
        </HelperText>
      )}

      <DatePicker
        open={open}
        mode={mode}
        onClose={hideDialog}
        onConfirm={onDone}
        initDate={
          field.value && field.value !== 'MM/DD/YYYY'
            ? moment(field.value, 'MM/DD/YYYY').toDate()
            : undefined
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    minHeight: 55,
  },
  dateContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    flexGrow: 1,
  },
  helperText: {
    margin: 0,
    minHeight: 20,
    padding: 0,
    paddingVertical: 0,
  },
});
