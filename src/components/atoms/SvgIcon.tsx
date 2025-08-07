import React, { ComponentType } from 'react';
import {
  type ColorValue,
  StyleProp,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { SvgProps } from 'react-native-svg';

import home from '@/assets/icons/svg/home.svg';

export type SvgIconTypes = keyof typeof iconSvgRegistry;

type SvgIconProps = {
  icon: SvgIconTypes;
  color?: ColorValue;
  size?: number;
  containerStyle?: StyleProp<ViewStyle>;
  onPress?: TouchableOpacityProps['onPress'];
} & TouchableOpacityProps;

export const SvgIcon = (props: SvgIconProps) => {
  const {
    icon,
    color,
    size,
    containerStyle: $containerStyleOverride,
    ...WrapperProps
  } = props;

  const isPressable = !!WrapperProps.onPress;
  const Wrapper = (isPressable ? TouchableOpacity : View) as ComponentType<
    TouchableOpacityProps | ViewProps
  >;

  const IconComponent = iconSvgRegistry[icon];

  const $svgProps: SvgProps = {
    color,
    width: size,
    height: size,
  };

  return (
    <Wrapper
      accessibilityRole={isPressable ? 'imagebutton' : undefined}
      {...WrapperProps}
      style={$containerStyleOverride}
    >
      <IconComponent {...$svgProps} />
    </Wrapper>
  );
};

export const iconSvgRegistry = {
  home,
};
