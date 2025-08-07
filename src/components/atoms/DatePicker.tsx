import React, { FC } from 'react';
import { Platform } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

export type DatePickerMode = 'date' | 'time' | 'datetime';

type DatePickerProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: Date) => void;
  mode: DatePickerMode;
  initDate?: Date;
};

export const DatePicker: FC<DatePickerProps> = ({
  open,
  onClose,
  onConfirm,
  mode,
  initDate,
}) => {
  const handleConfirm = (date: Date) => {
    onConfirm(date);
    onClose();
  };

  const displayType =
    Platform.OS === 'android'
      ? 'default'
      : mode === 'datetime'
        ? 'inline'
        : 'spinner';

  return (
    <DateTimePickerModal
      isVisible={open}
      mode={mode}
      onConfirm={handleConfirm}
      onCancel={onClose}
      date={initDate}
      display={displayType}
    />
  );
};
