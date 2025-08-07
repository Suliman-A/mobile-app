import React, { FC } from 'react';
import {
  TouchableRipple as TouchableRipplePaper,
  TouchableRippleProps,
} from 'react-native-paper';

export const TouchableRipple: FC<TouchableRippleProps> = ({
  children,
  ...props
}) => {
  return <TouchableRipplePaper {...props}>{children}</TouchableRipplePaper>;
};
