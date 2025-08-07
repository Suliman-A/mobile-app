import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider as PaperDivider } from 'react-native-paper';

import { useAppTheme } from '@/hooks/useAppTheme';
import { TxKeyPath } from '@/i18n';
import { spacing } from '@/theme';

import Text from './Text';

type DividerProps = {
  tx?: TxKeyPath;
  text?: string;
} & Omit<React.ComponentProps<typeof PaperDivider>, 'children'>;

const Divider = ({ tx, text, ...props }: DividerProps) => {
  const { style: $styleOverride } = props;
  const { colors } = useAppTheme();

  if (tx || text) {
    return (
      <View style={[styles.container, $styleOverride]}>
        <PaperDivider
          style={[styles.line, { backgroundColor: colors.outline }]}
        />
        <View style={styles.textContainer}>
          <Text
            tx={tx}
            text={text}
            style={[styles.text, { color: colors.onSurfaceVariant }]}
          />
        </View>
        <PaperDivider
          style={[styles.line, { backgroundColor: colors.outline }]}
        />
      </View>
    );
  }

  return (
    <PaperDivider
      style={[styles.simpleDivider, { backgroundColor: colors.outline }]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  line: {
    flex: 1,
    height: 1,
  },
  textContainer: {
    paddingHorizontal: 21,
  },
  text: {
    fontSize: 13,
  },
  simpleDivider: {
    height: 1,
    marginVertical: spacing.sm,
  },
});

export default Divider;
