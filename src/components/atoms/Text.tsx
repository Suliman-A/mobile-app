import { TranslateOptions } from 'i18n-js';
import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import {
  Text as TextPaper,
  TextProps as PaperTextProps,
} from 'react-native-paper';

import { translate, TxKeyPath } from '@/i18n';
import { typography } from '@/theme';

type Weights = keyof typeof typography.primary;

export type TextProps = {
  tx?: TxKeyPath;
  text?: string;
  txOptions?: TranslateOptions;
  style?: StyleProp<TextStyle>;
  weight?: Weights;
  children?: React.ReactNode;
} & Omit<PaperTextProps<Text>, 'children'>;

const Text = (props: TextProps) => {
  const {
    weight,
    tx,
    txOptions,
    text,
    children,
    style: $styleOverride,
    ...rest
  } = props;

  const i18nText = tx && translate(tx, txOptions);
  const content = i18nText || text || children;

  const $styles: StyleProp<TextStyle> = [
    weight && $fontWeightStyles[weight],
    $styleOverride,
  ];

  return (
    <TextPaper {...rest} style={$styles}>
      {content}
    </TextPaper>
  );
};

const $fontWeightStyles = Object.entries(typography.primary).reduce(
  (acc, [weight, fontFamily]) => {
    return { ...acc, [weight]: { fontFamily } };
  },
  {},
) as Record<Weights, TextStyle>;

export default Text;
