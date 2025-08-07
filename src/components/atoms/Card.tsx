import React, { memo } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Card as CardPaper } from 'react-native-paper';

import { useAppTheme } from '@/hooks';
import { spacing } from '@/theme';

type CardProps = {
  children?: React.ReactNode;
  style?: ViewStyle;
};

const Card = memo(({ children, style }: CardProps) => {
  const { colors } = useAppTheme();

  return (
    <CardPaper
      style={[styles.card, { backgroundColor: colors.surface }, style]}
    >
      <CardPaper.Content>{children}</CardPaper.Content>
    </CardPaper>
  );
});

Card.displayName = 'Card';

export default Card;

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
  },
});
