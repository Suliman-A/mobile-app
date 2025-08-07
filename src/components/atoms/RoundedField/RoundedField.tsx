import React, { FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { TouchableRipple } from '@/components/atoms';
import { useAppTheme } from '@/hooks/useAppTheme';
import { spacing } from '@/theme';
import { HexColor } from '@/theme/theme.types';

import { RoundedTextField, RoundedChoose, RoundedDate } from './components';

type RoundedItemProps = {
  onPress?: () => void;
  error?: boolean;
  children: React.ReactNode;
  disablePadding?: boolean;
  color?: HexColor;
  isActive?: boolean;
};

type TableSubComponents = {
  Text: typeof RoundedTextField;
  Choose: typeof RoundedChoose;
  Date: typeof RoundedDate;
};

const RoundedField: FC<RoundedItemProps> & TableSubComponents = ({
  children,
  error,
  onPress,
  disablePadding,
  color,
  isActive = false,
}) => {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: error
            ? colors.error
            : isActive
              ? colors.primary
              : colors.outline,
        },
        error && styles.error,
      ]}
    >
      <TouchableRipple
        onPress={onPress}
        style={[
          styles.item,
          { backgroundColor: color ?? colors.secondary },
          disablePadding && styles.disablePadding,
        ]}
      >
        {children}
      </TouchableRipple>
    </View>
  );
};

RoundedField.Text = RoundedTextField;
RoundedField.Choose = RoundedChoose;
RoundedField.Date = RoundedDate;

export { RoundedField };

const styles = StyleSheet.create({
  container: {
    borderRadius: 11,
    borderWidth: 1,
    overflow: 'hidden',
    minHeight: 50,
  },
  disablePadding: {
    paddingVertical: 0,
  },
  error: {
    borderWidth: 1,
  },
  item: {
    borderRadius: 10,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: spacing.sm,
  },
});
